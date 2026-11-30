import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@infra/prisma/prisma.service';
import { EnvKey, type TrackAnalyticsData, type TrackAnalyticsResult } from '@event-space/shared';
import { ANALYTICS_CONFIG } from '@event-space/shared/constants';
import { rememberUserSource, resolveSourceRef } from '@modules/source/source-access';
import { toDateKey } from '../../shared/utils/app-day.util';
import { isBot } from './is-bot';
import { visitorFingerprint } from './visitor-fingerprint';

const DAY_MS = 24 * 60 * 60 * 1000;

function fingerprintCutoff(now: Date): Date {
	return new Date(now.getTime() - ANALYTICS_CONFIG.FINGERPRINT_DAYS * DAY_MS);
}

@Injectable()
export class AnalyticsService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly config: ConfigService,
	) {}

	async track(
		data: TrackAnalyticsData,
		context: { userAgent?: string; role?: string; ip?: string },
		now: Date = new Date(),
	): Promise<TrackAnalyticsResult> {
		if (context.role === 'ADMIN' || isBot(context.userAgent)) return { recorded: false };

		const eventId = data.type === 'VISIT' ? null : (data.eventId ?? null);

		try {
			const fingerprint = visitorFingerprint(
				{ ip: context.ip, userAgent: context.userAgent, device: data.device },
				this.config.getOrThrow<string>(EnvKey.JWT_ACCESS_SECRET),
			);
			const visitorId = await this.resolveVisitor(data.visitorId, fingerprint, now);
			const { sourceRef } = await resolveSourceRef(this.prisma, data.ref);
			const { count } = await this.prisma.analyticsEvent.createMany({
				data: [
					{
						type: data.type,
						visitorId,
						day: toDateKey(now),
						targetKey: data.type === 'VISIT' ? (data.visitId ?? '') : (eventId ?? ''),
						eventId,
						sourceRef,
						fingerprint,
					},
				],
				skipDuplicates: true,
			});
			return { recorded: count > 0, visitorId };
		} catch (error) {
			if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
				return { recorded: false };
			}
			throw error;
		}
	}

	@Cron(CronExpression.EVERY_DAY_AT_2AM)
	async forgetOldFingerprints(): Promise<void> {
		await this.prisma.analyticsEvent.updateMany({
			where: { fingerprint: { not: null }, createdAt: { lt: fingerprintCutoff(new Date()) } },
			data: { fingerprint: null },
		});
	}

	async rememberUserSource(userId: string, ref: string | undefined): Promise<void> {
		const source = await resolveSourceRef(this.prisma, ref);
		await rememberUserSource(this.prisma, userId, source);
	}

	private async resolveVisitor(
		visitorId: string,
		fingerprint: string | null,
		now: Date,
	): Promise<string> {
		if (!fingerprint) return visitorId;

		const known = await this.prisma.analyticsEvent.findFirst({
			where: { visitorId },
			select: { id: true },
		});
		if (known) return visitorId;

		const same = await this.prisma.analyticsEvent.findFirst({
			where: { fingerprint, createdAt: { gte: fingerprintCutoff(now) } },
			orderBy: { createdAt: 'desc' },
			select: { visitorId: true },
		});
		return same?.visitorId ?? visitorId;
	}
}
