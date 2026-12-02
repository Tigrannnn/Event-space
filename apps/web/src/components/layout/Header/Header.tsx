'use client';

import React from 'react';
import Link from 'next/link';
import { localizePath } from '@/lib/i18n/config';
import Button from '@/components/ui/Buttons/Button';
import { SearchBar } from '@/components/ui/SearchBar';
import { SearchDropdown } from '@/features/search';
import { ModalType } from '@/stores';
import { AuthGhost, GhostLabel } from './AuthGhost';
import { useHeaderControls } from './useHeaderControls';

import { SearchIcon } from 'lucide-react';

/**
 * Main header component.
 * - Desktop: Logo + Search + Auth buttons
 * - Mobile: Search (buttons hidden, shown in bottom nav)
 */
export default function Header() {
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
	const [brandFirstWord, ...brandRestWords] = brand.name.split(' ');
	const brandRest = brandRestWords.join(' ');

	const ghostPill =
		'flex items-center rounded-full border border-white/40 bg-white/25 px-4 py-2 text-sm font-bold lg:px-5 lg:py-2.5';
	const ghostLabels =
		authHint === 'user'
			? [translate('header.favorites'), translate('header.bookings'), translate('header.profile')]
			: [translate('header.signUp'), translate('header.logIn')];
	const ghost = (
		<AuthGhost className="gap-3">
			{ghostLabels.map((label) => (
				<span key={label} className={ghostPill}>
					<GhostLabel tone="bg-white/40">{label}</GhostLabel>
				</span>
			))}
		</AuthGhost>
	);

	return (
		<header className="from-primary to-accent relative top-0 z-40 bg-linear-to-r px-2 py-3 sm:px-8 md:py-6 lg:py-10">
			<div className="mx-auto px-4 sm:px-6 lg:px-8">
				{/* The brand name and the search field do not fit one phone-width row, so the
				    name takes its own line there rather than being dropped: on a demo built
				    for a specific company, whose name is on it is the whole point. */}
				<div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
					{/* Logo */}
					<Link
						href={localizePath('/', navigation.locale)}
						// max-w-full + wrapping so an unusually long brand name breaks onto a
						// second line instead of running off the side of a phone.
						className="group flex max-w-full shrink-0 cursor-pointer flex-wrap rounded-xl bg-white/40 px-2.5 py-1.5 text-xl leading-none font-black tracking-tighter uppercase backdrop-blur-md transition-all duration-300 hover:bg-white/25 sm:px-3 sm:py-2 sm:text-2xl lg:px-4 lg:text-3xl"
					>
						<span className="text-primary group-hover:text-primary/80 transition-colors duration-300">
							{brandFirstWord}
						</span>
						{brandRest && (
							<>
								<span className="text-primary/60 mx-0.5"> </span>
								<span className="text-accent group-hover:text-accent/80 transition-colors duration-300">
									{brandRest}
								</span>
							</>
						)}
					</Link>
					{/* Search with button */}
					<div className="flex w-full min-w-0 flex-1 items-center gap-2">
						<div ref={searchBox.containerRef} className="relative flex-1">
							<SearchBar
								value={inputValue}
								onChange={(value) => {
									setInputValue(value);
									searchBox.setOpen(true);
								}}
								onKeyDown={handleKeyDown}
								onFocus={() => searchBox.setOpen(true)}
								placeholder={translate('header.searchPlaceholder')}
								dimmed={searchBox.open}
							/>
							<SearchDropdown box={searchBox} />
						</div>
						<button
							onClick={handleSubmitSearch}
							className="hidden cursor-pointer rounded-xl bg-white/20 p-2.5 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/30 sm:block sm:rounded-xl sm:p-3 lg:rounded-2xl"
							type="button"
							aria-label={translate('header.search')}
						>
							<SearchIcon className="h-4 w-4 lg:h-6 lg:w-6" />
						</button>
					</div>

					{/* Auth buttons */}
					<nav className="hidden shrink-0 items-center gap-3 md:flex">
						{!isHydrated || isUserLoading ? (
							ghost
						) : user ? (
							// Links so Next prefetches the route before the click is made.
							<>
								<Link href={localizePath('/favorites', navigation.locale)}>
									<Button
										variant="secondary"
										className="relative rounded-full border border-white/40 bg-white/25 px-4 py-2 text-sm text-white backdrop-blur-md hover:bg-white/35 hover:text-white sm:rounded-full lg:px-5 lg:py-2.5 dark:border-white/30 dark:bg-white/20 dark:text-white dark:hover:bg-white/30 dark:hover:text-white"
									>
										{translate('header.favorites')}
										{myFavoritesCount > 0 && (
											<span className="absolute -top-2 -right-1 inline-flex min-w-4 items-center justify-center rounded-full bg-red-600 px-1 py-0.5 text-[10px] leading-none font-bold text-white ring-2 ring-white/70">
												{myFavoritesCount}
											</span>
										)}
									</Button>
								</Link>

								<Link href={localizePath('/bookings', navigation.locale)}>
									<Button
										variant="secondary"
										className="relative rounded-full border border-white/40 bg-white/25 px-4 py-2 text-sm text-white backdrop-blur-md hover:bg-white/35 hover:text-white sm:rounded-full lg:px-5 lg:py-2.5 dark:border-white/30 dark:bg-white/20 dark:text-white dark:hover:bg-white/30 dark:hover:text-white"
									>
										{translate('header.bookings')}
										{myBookingsCount > 0 && (
											<span className="absolute -top-2 -right-1 inline-flex min-w-4 items-center justify-center rounded-full bg-red-600 px-1 py-0.5 text-[10px] leading-none font-bold text-white ring-2 ring-white/70">
												{myBookingsCount}
											</span>
										)}
									</Button>
								</Link>

								<Link href={localizePath('/profile', navigation.locale)}>
									<Button
										variant="secondary"
										className="rounded-full border border-white/40 bg-white/25 px-4 py-2 text-sm text-white backdrop-blur-md hover:bg-white/35 hover:text-white sm:rounded-full lg:px-5 lg:py-2.5 dark:border-white/30 dark:bg-white/20 dark:text-white dark:hover:bg-white/30 dark:hover:text-white"
									>
										{user.name.split(' ')[0].trim().length <= 10
											? user.name.split(' ')[0]
											: translate('header.profile')}
									</Button>
								</Link>
							</>
						) : (
							<>
								<Button
									variant="secondary"
									onClick={() => openModal(ModalType.Register)}
									className="rounded-full border border-white/40 bg-white/25 px-4 py-2 text-sm text-white backdrop-blur-md hover:bg-white/35 hover:text-white sm:rounded-full lg:px-5 lg:py-2.5 dark:border-white/30 dark:bg-white/20 dark:text-white dark:hover:bg-white/30 dark:hover:text-white"
								>
									{translate('header.signUp')}
								</Button>
								<Button
									variant="secondary"
									onClick={() => openModal(ModalType.Login)}
									className="rounded-full border border-white/40 bg-white/25 px-4 py-2 text-sm text-white backdrop-blur-md hover:bg-white/35 hover:text-white sm:rounded-full lg:px-5 lg:py-2.5 dark:border-white/30 dark:bg-white/20 dark:text-white dark:hover:bg-white/30 dark:hover:text-white"
								>
									{translate('header.logIn')}
								</Button>
							</>
						)}
					</nav>
				</div>
			</div>
		</header>
	);
}
