'use client';

import { useState } from 'react';
import { quoteBooking, type EventOccurrence } from '@event-space/shared';
import { useFormatCurrency, useFormatDate } from '@/hooks/format';
import { useTranslation } from '@/hooks/translation';
import { cn } from '@/utils/cn';
import { ScrollFade } from '@/components/ui/ScrollFade';
import type { OccurrencePickerProps } from './OccurrencePicker';

interface OccurrenceCardsProps extends OccurrencePickerProps {
	disableBooked?: boolean;
	isPlain?: boolean;
}

const FIRST_SHOWN = 4;

const spotsOf = (occurrence: EventOccurrence): number =>
	Math.max(0, occurrence.maxParticipants - occurrence.currentParticipants);

export function OccurrenceCards({
	occurrences,
	selectedId,
	onSelect,
	price,
	isBooked,
	disabled = false,
	disableBooked = false,
	isPlain = false,
}: OccurrenceCardsProps) {
	const translate = useTranslation();
	const formatCurrency = useFormatCurrency();
	const { formatDayMonth, formatTime } = useFormatDate();
	const [isExpanded, setExpanded] = useState(false);

	const selectedIndex = occurrences.findIndex((occurrence) => occurrence.id === selectedId);
	const shownCount =
		isPlain || isExpanded ? occurrences.length : Math.max(FIRST_SHOWN, selectedIndex + 1);
	const shown = occurrences.slice(0, shownCount);

	return (
		<div>
			<ScrollFade role="radiogroup" className="flex max-h-96 flex-col gap-1.5">
				{shown.map((occurrence) => {
					const spots = spotsOf(occurrence);
					const isSoldOut = spots === 0;
					const booked = isBooked?.(occurrence.id) ?? false;
					const isSelected = occurrence.id === selectedId;
					const isBlocked = isSoldOut || (disableBooked && booked);
					const quote = quoteBooking(
						{ price, discountPercent: occurrence.discountPercent },
						{ quantity: 1 },
					);
					const note = isSoldOut
						? translate('booking.soldOut')
						: booked
							? translate('booking.alreadyBooked')
							: `${spots} ${translate('booking.spotsLeft')}`;

					return (
						<button
							key={occurrence.id}
							type="button"
							role="radio"
							aria-checked={isSelected}
							disabled={disabled || isBlocked}
							onClick={() => onSelect(occurrence.id)}
							className={cn(
								'flex w-full items-start justify-between gap-3 rounded-2xl border-2 px-4 py-2.5 text-left tabular-nums transition-colors',
								isPlain ? 'bg-gray-100' : 'bg-white',
								isSelected ? 'border-primary' : 'border-transparent',
								!isSelected && !isBlocked && 'hover:border-gray-300',
								isBlocked && 'cursor-not-allowed opacity-50',
							)}
						>
							<span className="min-w-0">
								<span className="block text-base font-medium text-gray-900" suppressHydrationWarning>
									{formatDayMonth(occurrence.date)}
								</span>
								<span className="block text-sm text-gray-500" suppressHydrationWarning>
									{formatTime(occurrence.date)}, {note}
								</span>
							</span>
							<span className="shrink-0 text-right">
								<span className="block text-base font-medium text-gray-900">
									{formatCurrency(quote.unitPrice)}
								</span>
								{quote.discountPercent > 0 && (
									<span className="block text-sm">
										<s className="text-gray-500">{formatCurrency(quote.baseUnitPrice)}</s>{' '}
										<span className="font-medium text-red-500">
											{translate('event.discountOff', { percent: quote.discountPercent })}
										</span>
									</span>
								)}
							</span>
						</button>
					);
				})}
			</ScrollFade>
			{shownCount < occurrences.length && (
				<button
					type="button"
					onClick={() => setExpanded(true)}
					className="mt-2 px-1 text-base text-gray-500 underline underline-offset-4 hover:text-gray-900"
				>
					{translate('event.showAllDates', { count: occurrences.length })}
				</button>
			)}
		</div>
	);
}
