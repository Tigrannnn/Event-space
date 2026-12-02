'use client';

import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { useSkinNav } from '@/hooks/skinNav';
import { localizePath } from '@/lib/i18n/config';
import { ModalType } from '@/stores';
import LanguagePill from '@/components/ui/LanguageSwitcher/LanguagePill';
import ContactIcons from './ContactIcons';
import ContactTile from './ContactTile';
import { SEARCH_INPUT_PROPS, SearchDropdown } from '@/features/search';
import { AuthGhost, GhostLabel, GhostShape } from './AuthGhost';
import { useHeaderControls } from './useHeaderControls';

const countBadge =
	'absolute -top-1.5 -right-2 inline-flex min-w-4 items-center justify-center rounded-full bg-(--brand-accent) px-1 py-0.5 text-[10px] leading-none font-bold text-white';

/**
 * The soft skin's header: one band blending from the brand colour to its accent with a rounded bottom edge, the name set
 * as a serif wordmark, and a pill-shaped search centred underneath. Where the classic header
 * stacks a gradient strip over a gradient band, this keeps everything in a single calm one.
 */
export default function HeaderSoft() {
	const { FavoritesIcon, BookingsIcon, favoritesLabel, bookingsLabel } = useSkinNav();
	const {
		navigation,
		translate,
		brand,
		openModal,
		user,
		isUserLoading,
		isHydrated,
		authHint,
		myBookingsCount,
		myFavoritesCount,
		inputValue,
		setInputValue,
		handleSubmitSearch,
		handleKeyDown,
		searchBox,
	} = useHeaderControls();

	const pill =
		'relative flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/25';

	const ghost =
		authHint === 'user' ? (
			<AuthGhost className="gap-1.5">
				{[favoritesLabel, bookingsLabel].map((label) => (
					<span key={label} className={pill}>
						<GhostShape className="size-[18px] rounded bg-white/30" />
						<GhostLabel tone="bg-white/30">{label}</GhostLabel>
					</span>
				))}
				<span className="flex items-center gap-2 rounded-full bg-white/35 py-1.5 pr-4 pl-1.5 text-sm font-bold">
					<GhostShape className="size-7 rounded-full bg-white/50" />
					<GhostLabel tone="bg-white/50">{translate('header.profile')}</GhostLabel>
				</span>
			</AuthGhost>
		) : (
			<AuthGhost className="gap-1.5">
				<span className={pill}>
					<GhostLabel tone="bg-white/30">{translate('header.logIn')}</GhostLabel>
				</span>
				<span className="rounded-full bg-white/35 px-5 py-2 text-sm font-bold text-transparent">
					{translate('header.signUp')}
				</span>
			</AuthGhost>
		);

	return (
		<header className="from-primary to-accent relative z-40 rounded-b-[2rem] bg-linear-to-r text-white shadow-lg sm:rounded-b-[2.5rem]">
			<div className="relative mx-auto max-w-[1600px] px-4 pt-4 pb-5 sm:px-8 sm:pt-5 sm:pb-6">
				<div className="flex flex-wrap items-center gap-x-4 gap-y-3">
					<Link
						href={localizePath('/', navigation.locale)}
						className="flex max-w-full shrink-0 items-center"
					>
						<span className="font-(family-name:--font-display) text-2xl font-bold tracking-tight text-white sm:text-3xl">
							{brand.name}
						</span>
					</Link>

					<div className="ml-auto flex items-center gap-2 md:hidden">
						<ContactTile onDark />
						<LanguagePill onDark />
					</div>

					<nav className="ml-auto hidden shrink-0 items-center gap-1.5 md:flex">
						<ContactIcons onDark className="mr-1" />
						<LanguagePill onDark className="mr-1" />
						{!isHydrated || isUserLoading ? (
							ghost
						) : user ? (
							<>
								<Link href={localizePath('/favorites', navigation.locale)} className={pill}>
									<span className="relative">
										<FavoritesIcon className="size-[18px]" />
										{myFavoritesCount > 0 && <span className={countBadge}>{myFavoritesCount}</span>}
									</span>
									{favoritesLabel}
								</Link>
								<Link href={localizePath('/bookings', navigation.locale)} className={pill}>
									<span className="relative">
										<BookingsIcon className="size-[18px]" />
										{myBookingsCount > 0 && <span className={countBadge}>{myBookingsCount}</span>}
									</span>
									{bookingsLabel}
								</Link>
								<Link
									href={localizePath('/profile', navigation.locale)}
									className="text-primary flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-sm font-bold transition-transform hover:scale-[1.03]"
								>
									<span className="flex size-7 items-center justify-center rounded-full bg-(--brand-accent) text-xs font-bold text-white uppercase">
										{user.name.trim().charAt(0)}
									</span>
									{user.name.split(' ')[0].trim().length <= 10
										? user.name.split(' ')[0]
										: translate('header.profile')}
								</Link>
							</>
						) : (
							<>
								<button type="button" onClick={() => openModal(ModalType.Login)} className={pill}>
									{translate('header.logIn')}
								</button>
								<button
									type="button"
									onClick={() => openModal(ModalType.Register)}
									className="text-primary rounded-full bg-white px-5 py-2 text-sm font-bold transition-transform hover:scale-[1.03]"
								>
									{translate('header.signUp')}
								</button>
							</>
						)}
					</nav>
				</div>

				<div
					ref={searchBox.containerRef}
					className="relative mx-auto mt-4 flex w-full max-w-2xl items-center rounded-full bg-white p-1.5 pl-5 shadow-md"
				>
					<Search className="size-5 shrink-0 text-gray-400" />
					<input
						{...SEARCH_INPUT_PROPS}
						value={inputValue}
						onChange={(event) => {
							setInputValue(event.target.value);
							searchBox.setOpen(true);
						}}
						onFocus={() => searchBox.setOpen(true)}
						onKeyDown={handleKeyDown}
						placeholder={translate('header.searchPlaceholder')}
						className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[15px] text-gray-900 placeholder-gray-500 focus:outline-none"
					/>
					{inputValue && (
						<button
							type="button"
							onClick={() => setInputValue('')}
							className="mr-1 rounded-full p-1.5 text-gray-400 hover:text-gray-700"
							aria-label={translate('common.clearSearch')}
						>
							<X className="size-4" />
						</button>
					)}
					<button
						type="button"
						onClick={handleSubmitSearch}
						className="rounded-full bg-(--brand-accent) px-6 py-2.5 text-sm font-bold text-white transition-[filter] hover:brightness-95"
					>
						{translate('header.search')}
					</button>
					<SearchDropdown box={searchBox} />
				</div>
			</div>
		</header>
	);
}
