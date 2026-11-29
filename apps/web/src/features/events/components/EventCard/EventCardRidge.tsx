'use client';

import Link from 'next/link';
import { getEventCoverImageUrl } from '@event-space/shared';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import { useFormatCurrency, useFormatDate } from '@/hooks/format';
import { localizePath } from '@/lib/i18n/config';
import { ridgeTone } from '@/utils/ridge';
import { EventImageWithFallback } from '../EventImage';
import { useEventCardState, type EventCardProps } from './useEventCardState';

export default function EventCardRidge({ event }: EventCardProps) {
	const {
		translate,
		locale,
		eventIsAvailable,
		pricing,
		eventTranslation,
		firstOccurrenceDate,
		additionalOccurrencesCount,
		hasBooking,
		myBookingPath,
	} = useEventCardState(event);
	const formatCurrency = useFormatCurrency();
	const { formatDayMonth, formatTime } = useFormatDate();

	const percent = pricing.maxDiscountPercent ?? 0;
	const isDiscounted = percent > 0;

	const dateLabel = !eventIsAvailable
		? translate('event.eventEndedButton')
		: !firstOccurrenceDate
			? translate('event.newDatesSoon')
			: additionalOccurrencesCount > 0
				? translate('event.alsoDates', {
						date: formatDayMonth(firstOccurrenceDate),
						count: additionalOccurrencesCount,
					})
				: `${formatDayMonth(firstOccurrenceDate)}, ${formatTime(firstOccurrenceDate)}`;

	return (
		<article className="group relative flex flex-col" style={ridgeTone(event.category?.slug)}>
			<Link
				href={localizePath(`/events/${event.id}`, locale)}
				aria-label={translate('event.viewDetailsFor', { title: eventTranslation.title })}
				data-no-tooltip
				className="focus-visible:ring-primary absolute inset-0 z-10 rounded-[22px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
			/>

			<div className="relative aspect-square w-full overflow-hidden rounded-[22px] rounded-bl-none bg-gray-100 sm:aspect-4/5">
				<div className="size-full transition-transform duration-700 group-hover:scale-103">
					<EventImageWithFallback
						src={getEventCoverImageUrl(event) ?? ''}
						alt={eventTranslation.title}
					/>
				</div>
				<span
					aria-hidden
					className="pointer-events-none absolute inset-0 rounded-[22px] rounded-bl-none ring-1 ring-black/10 ring-inset"
				/>
				<div className="absolute top-3 right-3 z-20">
					<FavoriteButton eventId={event.id} />
				</div>
				<span className="ridge-notch">
					<span
						className="block truncate rounded-full bg-(--c) px-4 py-1.5 text-[15px] leading-snug font-medium text-gray-900 tabular-nums"
						suppressHydrationWarning
					>
						{dateLabel}
					</span>
				</span>
			</div>

			<h3 className="mt-4 line-clamp-2 text-[22px] leading-tight font-medium tracking-tight text-balance text-gray-900">
				{eventTranslation.title}
			</h3>

			<p
				className="mt-2 flex flex-wrap items-baseline gap-x-2 text-lg text-gray-900 tabular-nums"
				suppressHydrationWarning
			>
				<span>
					{isDiscounted ? `${translate('event.priceFrom')} ` : ''}
					{formatCurrency(pricing.fromPrice)}
				</span>
				{isDiscounted && (
					<>
						<s className="text-gray-500">{formatCurrency(pricing.basePrice)}</s>
						<span className="font-medium text-red-500">
							{translate('event.discountOff', { percent })}
						</span>
					</>
				)}
			</p>

			{hasBooking && (
				<Link
					href={localizePath(myBookingPath, locale)}
					className="relative z-20 mt-2 w-fit text-base text-gray-500 underline underline-offset-4 hover:text-gray-900"
				>
					{translate('event.viewMyBooking')}
				</Link>
			)}
		</article>
	);
}
