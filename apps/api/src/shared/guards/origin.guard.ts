import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { AppErrorCode } from '@event-space/shared';
import type { Request } from 'express';
import { AppException } from '../exceptions/app.exception';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

function parseUrl(value: string): URL | null {
	try {
		return new URL(value.trim());
	} catch {
		return null;
	}
}

@Injectable()
export class OriginGuard implements CanActivate {
	private readonly allowedOrigins: Set<string>;

	constructor(allowedOrigins: string[]) {
		this.allowedOrigins = new Set(allowedOrigins.flatMap((origin) => parseUrl(origin)?.origin ?? []));
	}

	canActivate(context: ExecutionContext): boolean {
		const request = context.switchToHttp().getRequest<Request>();
		if (SAFE_METHODS.has(request.method)) return true;

		const { origin } = request.headers;
		if (origin === undefined) return true;

		const url = parseUrl(origin);
		if (url && (this.allowedOrigins.has(url.origin) || this.isOwnHost(request, url.host))) {
			return true;
		}

		throw new AppException(AppErrorCode.FORBIDDEN);
	}

	private isOwnHost(request: Request, originHost: string): boolean {
		return [request.headers.host, request.headers['x-forwarded-host']].includes(originHost);
	}
}
