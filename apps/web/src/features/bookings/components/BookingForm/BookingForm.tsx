'use client';

import { useRef, useState } from 'react';
import { ModalHeader } from '@/components/ui/Modal';
import Link from 'next/link';
import Button from '@/components/ui/Buttons/Button';
import { localizePath } from '@/lib/i18n/config';
import Input from '@/components/ui/Inputs/Input';
import QuantitySelector from '../QuantitySelector';
import type { BookingFormProps } from './types';
import { useTranslation } from '@/hooks/translation';
import {
	EmailSchema,
	getEventTranslation,
	NameSchema,
	PhoneSchema,
	quoteBooking,
	suggestEmailCorrection,
	type EventOccurrence,
} from '@event-space/shared';
import { useFormatCurrency } from '@/hooks/format';
import { useFormatDate } from '@/hooks/format/useFormatDate';
import { useHasBookingForOccurrence, usePromoCodeQuote } from '../../hooks/useBookings';
import { TimeZoneNote } from '@/components/shared/TimeZoneNote';
import { VerticalScroll } from '@/components/ui/VerticalScroll';
import { OccurrencePrice } from '../OccurrencePrice';
import { OccurrenceChips } from '../OccurrencePicker/OccurrenceChips';
import { OccurrenceRows } from '../OccurrencePicker/OccurrenceRows';
import { OccurrenceCards } from '../OccurrencePicker/OccurrenceCards';
import { OccurrencePills } from '../OccurrencePicker/OccurrencePills';
import { useModuleEnabled, useSkin } from '@/providers/BrandProvider';
import { RidgeBand } from '@/components/shared/Ridge';
import { FlashValue } from '@/components/ui/FlashValue';
import { useApiError } from '@/hooks/apiError';
import { useModalStore } from '@/stores/modalStore/modalStore';
import { ModalType } from '@/stores/modalStore/types';

export default function BookingForm({
	event,
	initialQuantity,
	maxQuantity,
	onSubmit,
	onOccurrenceSelect,
	selectedOccurrence,
	isLoading,
	submitLabel,
	title,
	onClose,
	userPhone,
	isGuest = false,
}: BookingFormProps) {
	const translate = useTranslation();
	const promoCodesEnabled = useModuleEnabled('promoCodes');
	const locale = translate.locale;
	const [quantity, setQuantity] = useState(initialQuantity);
	const [phone, setPhone] = useState(userPhone || '');
	const [phoneError, setPhoneError] = useState('');
	const [guestName, setGuestName] = useState('');
	const [guestEmail, setGuestEmail] = useState('');
	const [guestEmailError, setGuestEmailError] = useState('');
	const [guestEmailRepeat, setGuestEmailRepeat] = useState('');
	const { openModal } = useModalStore();
	const [promoCodeInput, setPromoCodeInput] = useState('');
	const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
	const formatCurrency = useFormatCurrency();
	const { formatDateTime } = useFormatDate();
	const { hasBooking: isOccurrenceBooked } = useHasBookingForOccurrence();
	const skin = useSkin();
	const isMinimal = skin === 'minimal';
	const isListing = skin === 'listing';
	const isMarket = skin === 'market';
	const isCapsule = skin === 'capsule';
	const isRidge = skin === 'ridge';
	const [step, setStep] = useState<'when' | 'who'>('when');
	const showsWhen = !isRidge || step === 'when';
	const showsWho = !isRidge || step === 'who';
	const DatePicker = isListing
		? OccurrenceRows
		: isCapsule
			? OccurrencePills
			: isRidge
				? OccurrenceCards
				: OccurrenceChips;
	const selectedRef = useRef<HTMLButtonElement>(null);
	const apiError = useApiError();
	const promoQuote = usePromoCodeQuote(selectedOccurrence?.id, quantity, appliedPromoCode);

	// Filter and sort future occurrences
	const now = new Date();
	const futureOccurrences = (event.occurrences ?? [])
		.filter((o) => new Date(o.date) > now)
		.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

	const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));
	const handleIncrement = () => setQuantity((q) => Math.min(maxQuantity, q + 1));

	const handleOccurrenceSelect = (occurrence: EventOccurrence) => {
		const spotsLeft = occurrence.maxParticipants - occurrence.currentParticipants;
		if (spotsLeft > 0) {
			onOccurrenceSelect(occurrence);
			// Reset quantity if it exceeds new maxQuantity
			if (quantity > spotsLeft) {
				setQuantity(1);
			}
		}
	};

	const baseQuote = quoteBooking(
		{ price: event.price, discountPercent: selectedOccurrence?.discountPercent },
		{ quantity },
	);
	// The server has the final word on price once a code is applied — it alone knows whether
	// the code actually beats the tour's own discount, so the preview must match it exactly.
	const quote = promoQuote.data
		? {
				...baseQuote,
				total: promoQuote.data.amount,
				baseTotal: promoQuote.data.baseAmount,
				discountPercent: promoQuote.data.discountPercent,
			}
		: baseQuote;
	const t = getEventTranslation(event, locale);
	const isPhoneValid = phone.trim() ? PhoneSchema.safeParse(phone.trim()).success : false;
	// An email typed wrong sends the ticket nowhere, and the money has already gone by then, so
	// the address is typed twice and a likely slip in a popular domain is pointed out.
	const emailsMatch = guestEmail.trim().toLowerCase() === guestEmailRepeat.trim().toLowerCase();
	const emailSuggestion = isGuest ? suggestEmailCorrection(guestEmail) : null;
	const isGuestValid =
		!isGuest ||
		(NameSchema.safeParse(guestName.trim()).success &&
			EmailSchema.safeParse(guestEmail.trim()).success &&
			emailsMatch);

	const handleApplyPromoCode = () => {
		const trimmed = promoCodeInput.trim();
		if (trimmed) setAppliedPromoCode(trimmed);
	};

	const handleRemovePromoCode = () => {
		setAppliedPromoCode(null);
		setPromoCodeInput('');
	};

	const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const nextPhone = event.target.value;
		setPhone(nextPhone);

		if (!nextPhone.trim()) {
			setPhoneError('');
			return;
		}

		setPhoneError(
			PhoneSchema.safeParse(nextPhone.trim()).success ? '' : translate('booking.invalidPhone'),
		);
	};

	const handleSubmitClick = () => {
		const trimmedPhone = phone.trim();
		if (!selectedOccurrence || !trimmedPhone || !PhoneSchema.safeParse(trimmedPhone).success) {
			setPhoneError(translate('booking.invalidPhone'));
			return;
		}

		if (isGuest && !EmailSchema.safeParse(guestEmail.trim()).success) {
			setGuestEmailError(translate('booking.guestEmailInvalid'));
			return;
		}

		if (isGuest && !emailsMatch) {
			setGuestEmailError(translate('booking.guestEmailMismatch'));
			return;
		}

		setPhoneError('');
		onSubmit(
			quantity,
			trimmedPhone,
			promoQuote.isSuccess ? (appliedPromoCode ?? undefined) : undefined,
			isGuest ? { name: guestName.trim(), email: guestEmail.trim() } : undefined,
		);
	};

	const ridgeTitle =
		step === 'when'
			? translate('booking.whenAndHowMany')
			: translate(isGuest ? 'booking.whereToSend' : 'booking.howToReach');

	return (
		<>
		{isRidge && <RidgeBand slug={event.category?.slug} />}
		<div className="p-5 sm:p-6 in-data-[skin=ridge]:sm:p-8">
			<ModalHeader title={isRidge ? ridgeTitle : title} onClose={onClose} />

			<h3 className="line-clamp-2 [overflow-wrap:anywhere] font-bold text-gray-800 in-data-[skin=ridge]:font-normal in-data-[skin=ridge]:text-gray-500 dark:text-white">
				{t.title}
			</h3>
			{!isRidge && <p className="text-sm text-gray-500 dark:text-gray-400">{t.location}</p>}
			{isRidge && step === 'who' && selectedOccurrence && (
				<p className="mt-1 text-gray-900">
					{formatDateTime(selectedOccurrence.date)}, {quantity}{' '}
					{translate(quantity === 1 ? 'booking.spot' : 'booking.spots')}
				</p>
			)}

			{/* Occurrence Selector */}
			{showsWhen && (
			<div className="mt-6 space-y-2">
				<p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
					{translate('booking.selectDate')}
				</p>
				<TimeZoneNote />
				{futureOccurrences.length > 0 && (isMinimal || isListing || isMarket || isCapsule || isRidge) ? (
					<DatePicker
						occurrences={futureOccurrences}
						selectedId={selectedOccurrence?.id}
						onSelect={(id) => {
							const chosen = futureOccurrences.find((occurrence) => occurrence.id === id);
							if (chosen) handleOccurrenceSelect(chosen);
						}}
						price={event.price}
						isBooked={isOccurrenceBooked}
						disabled={isLoading}
						disableBooked
						{...(isRidge ? { isPlain: true } : {})}
					/>
				) : futureOccurrences.length > 0 ? (
					<VerticalScroll
						className="max-h-[min(22rem,40vh)] pr-1"
						contentClassName="space-y-2 py-1"
						scrollToRef={selectedRef}
					>
						{futureOccurrences.map((occurrence) => {
							const spotsLeft = occurrence.maxParticipants - occurrence.currentParticipants;
							const isSoldOut = spotsLeft <= 0;
							const isSelected = selectedOccurrence?.id === occurrence.id;
							const hasBooking = isOccurrenceBooked(occurrence.id);

							return (
								<button
									key={occurrence.id}
									ref={isSelected ? selectedRef : undefined}
									onClick={() => handleOccurrenceSelect(occurrence)}
									disabled={isSoldOut || isLoading || hasBooking}
									className={`w-full rounded-xl border p-3 text-left transition-all ${
										isSelected
											? 'border-primary bg-primary/10 dark:bg-primary/20'
											: isSoldOut || hasBooking
												? 'cursor-not-allowed border-gray-200 opacity-50 dark:border-gray-700'
												: 'hover:border-primary dark:hover:border-primary cursor-pointer border-gray-200 dark:border-gray-700'
									}`}
								>
									<div className="flex items-center justify-between">
										<span className="text-sm font-medium text-gray-900 dark:text-white">
											{formatDateTime(occurrence.date)}
										</span>
										<FlashValue
											watch={isSoldOut ? 'sold-out' : spotsLeft}
											className={`text-xs ${isSoldOut ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}
										>
											{isSoldOut
												? translate('booking.soldOut')
												: hasBooking
													? translate('booking.alreadyBooked')
													: `${spotsLeft} ${translate('booking.spotsLeft')}`}
										</FlashValue>
									</div>
									<OccurrencePrice
										price={event.price}
										discountPercent={occurrence.discountPercent}
										className="mt-1"
									/>
								</button>
							);
						})}
					</VerticalScroll>
				) : (
					<p className="text-sm text-gray-500 dark:text-gray-400">
						{translate('event.noUpcomingEvents')}
					</p>
				)}
			</div>
			)}

			{/* Quantity and Phone - shown only when occurrence is selected */}
			{selectedOccurrence && (
				<>
					{showsWhen && (
					<QuantitySelector
						quantity={quantity}
						maxQuantity={maxQuantity}
						onIncrement={handleIncrement}
						onDecrement={handleDecrement}
						disabled={isLoading}
						label={translate('booking.selectSpots')}
					/>
					)}

					{isGuest && showsWho && (
						<div className="mt-4 space-y-4">
							<div className="rounded-xl border border-gray-200 p-4 in-data-[skin=ridge]:rounded-[22px] in-data-[skin=ridge]:border-0 in-data-[skin=ridge]:bg-gray-100 in-data-[skin=ridge]:p-5 dark:border-gray-700">
								<p className="text-sm font-semibold text-gray-900 in-data-[skin=ridge]:text-base in-data-[skin=ridge]:font-medium dark:text-white">
									{translate('booking.guestPreferAccountTitle')}
								</p>
								<p className="mt-1 text-xs text-gray-500 in-data-[skin=ridge]:text-sm dark:text-gray-400">
									{translate('booking.guestPreferAccountHint')}
								</p>
								<div className="mt-3 flex gap-2">
									<Button
										type="button"
										variant="secondary"
										size="sm"
										className="flex-1 in-data-[skin=ridge]:bg-white"
										onClick={() => openModal(ModalType.Login)}
									>
										{translate('booking.guestLogin')}
									</Button>
									<Button
										type="button"
										variant="secondary"
										size="sm"
										className="flex-1 in-data-[skin=ridge]:bg-white"
										onClick={() => openModal(ModalType.Register)}
									>
										{translate('booking.guestRegister')}
									</Button>
								</div>
							</div>

							<div className="rounded-xl bg-amber-50 p-4 in-data-[skin=ridge]:rounded-[22px] in-data-[skin=ridge]:p-5 dark:bg-amber-950/30">
								<p className="text-sm font-semibold text-amber-900 in-data-[skin=ridge]:text-base in-data-[skin=ridge]:font-medium dark:text-amber-200">
									{translate('booking.guestWhyTitle')}
								</p>
								<ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-amber-900/90 in-data-[skin=ridge]:text-sm dark:text-amber-100/90">
									<li>{translate('booking.guestWhy1')}</li>
									<li>{translate('booking.guestWhy2')}</li>
									<li>{translate('booking.guestWhy3')}</li>
									<li className="font-semibold in-data-[skin=ridge]:font-medium">{translate('booking.guestWhy4')}</li>
								</ul>
							</div>

							<Input
								label={translate('booking.guestName')}
								value={guestName}
								onChange={(event) => setGuestName(event.target.value)}
								autoComplete="name"
								autoCapitalize="words"
								required
							/>
							<Input
								label={translate('booking.guestEmail')}
								type="email"
								value={guestEmail}
								onChange={(event) => {
									setGuestEmail(event.target.value);
									setGuestEmailError('');
								}}
								error={guestEmailError}
								autoComplete="email"
								autoCapitalize="none"
								autoCorrect="off"
								required
							/>
							{emailSuggestion && (
								<p className="-mt-2 text-xs text-amber-700 dark:text-amber-300">
									{translate('booking.guestEmailDidYouMean', { email: emailSuggestion })}{' '}
									<button
										type="button"
										className="font-semibold underline"
										onClick={() => {
											setGuestEmail(emailSuggestion);
											setGuestEmailError('');
										}}
									>
										{translate('booking.guestEmailFix')}
									</button>
								</p>
							)}
							<Input
								label={translate('booking.guestEmailConfirm')}
								type="email"
								value={guestEmailRepeat}
								onChange={(event) => setGuestEmailRepeat(event.target.value)}
								onPaste={(event) => event.preventDefault()}
								error={
									guestEmailRepeat && !emailsMatch ? translate('booking.guestEmailMismatch') : undefined
								}
								autoComplete="off"
								autoCapitalize="none"
								autoCorrect="off"
								required
							/>
						</div>
					)}

					{showsWho && (
					<div className="mt-4">
						<Input
							label={translate('booking.phone')}
							type="tel"
							autoComplete="tel"
							value={phone}
							onChange={handlePhoneChange}
							error={phoneError}
							required
						/>
					</div>
					)}

					{promoCodesEnabled && showsWho && (
						<div className="mt-4">
							{appliedPromoCode ? (
								<div className="space-y-1">
									<div className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2 dark:border-gray-700">
										<span className="text-sm text-gray-700 dark:text-gray-200">
											{promoQuote.isLoading
												? `${appliedPromoCode}…`
												: promoQuote.isSuccess
													? translate('booking.promoCodeApplied', { code: promoQuote.data.code })
													: appliedPromoCode}
										</span>
										<button
											type="button"
											onClick={handleRemovePromoCode}
											aria-label={translate('booking.promoCodeRemove')}
											className="text-xs text-gray-500 hover:text-gray-900 dark:hover:text-gray-100"
										>
											✕
										</button>
									</div>
									{promoQuote.isError && (
										<p className="text-xs text-red-500">{apiError(promoQuote.error)}</p>
									)}
									{promoQuote.isSuccess &&
										promoQuote.data.discountPercent !== promoQuote.data.promoCodeDiscountPercent && (
											<p className="text-xs text-amber-600 dark:text-amber-400">
												{translate('booking.promoCodeNotBetter', {
													percent: promoQuote.data.discountPercent,
												})}
											</p>
										)}
								</div>
							) : (
								<div className="flex items-end gap-2">
									<div className="flex-1">
										<Input
											label={translate('booking.promoCode')}
											value={promoCodeInput}
											onChange={(event) => setPromoCodeInput(event.target.value)}
											autoCapitalize="characters"
											autoCorrect="off"
											autoComplete="off"
											spellCheck={false}
										/>
									</div>
									<Button
										type="button"
										variant="secondary"
										onClick={handleApplyPromoCode}
										disabled={!promoCodeInput.trim()}
									>
										{translate('booking.promoCodeApply')}
									</Button>
								</div>
							)}
						</div>
					)}

					<div className="mt-4 space-y-1">
						{quote.discountPercent > 0 && (
							<>
								<div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
									<span>{translate('event.oldPrice')}</span>
									<span className="line-through">{formatCurrency(quote.baseTotal)}</span>
								</div>
								<div className="flex items-center justify-between text-sm font-semibold text-red-500">
									<span>{translate('event.discountOff', { percent: quote.discountPercent })}</span>
									<span>{formatCurrency(quote.total - quote.baseTotal)}</span>
								</div>
							</>
						)}
						<div className="flex items-center justify-between">
							<span className="text-gray-600 dark:text-gray-400">{translate('booking.totalPrice')}</span>
							<span className="text-primary text-2xl font-bold in-data-[skin=ridge]:font-medium">{formatCurrency(quote.total)}</span>
						</div>
					</div>
				</>
			)}

			{showsWho && (
			<p className="mt-6 text-xs text-gray-500 dark:text-gray-400">
				{translate('legal.agreeNote')
					.split(/(\{terms\}|\{privacy\})/)
					.map((part, index) => {
						if (part === '{terms}') {
							return (
								<Link
									key={index}
									href={localizePath('/terms', translate.locale)}
									className="text-primary hover:underline"
								>
									{translate('legal.termsLink')}
								</Link>
							);
						}
						if (part === '{privacy}') {
							return (
								<Link
									key={index}
									href={localizePath('/privacy', translate.locale)}
									className="text-primary hover:underline"
								>
									{translate('legal.privacyLink')}
								</Link>
							);
						}
						return <span key={index}>{part}</span>;
					})}
			</p>
			)}

			<div className="mt-4 flex gap-3">
				<Button
					variant="secondary"
					onClick={isRidge && step === 'who' ? () => setStep('when') : onClose}
					disabled={isLoading}
					className="flex-1"
				>
					{isRidge && step === 'who' ? translate('event.back') : translate('booking.cancel')}
				</Button>
				{showsWho ? (
					<Button
						variant="primary"
						onClick={handleSubmitClick}
						isLoading={isLoading}
						disabled={!selectedOccurrence || !isPhoneValid || !isGuestValid || isLoading}
						className="flex-1"
					>
						{submitLabel}
					</Button>
				) : (
					<Button
						variant="primary"
						onClick={() => setStep('who')}
						disabled={!selectedOccurrence || maxQuantity < 1}
						className="flex-1"
					>
						{translate('booking.next')}
					</Button>
				)}
			</div>
		</div>
		</>
	);
}
