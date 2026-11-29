'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { localizePath } from '@/lib/i18n/config';
import { ModalType } from '@/stores';
import { SEARCH_FIELD_DIM, SEARCH_INPUT_PROPS, SearchDropdown } from '@/features/search';
import LanguageMenu from '@/components/ui/LanguageSwitcher/LanguageMenu';
import { cn } from '@/utils/cn';
import { AuthSkeleton } from './AuthSkeleton';
import { useHeaderControls } from './useHeaderControls';

const navLink =
	'flex h-10 items-center gap-1.5 rounded-full px-4 text-base whitespace-nowrap text-gray-900 transition-colors hover:bg-gray-100';

const pill =
	'flex h-11 items-center rounded-full bg-gray-100 px-5 text-base font-medium whitespace-nowrap text-gray-900 transition-colors hover:bg-gray-200';

export default function HeaderRidge() {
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
	const [isSearchShown, setSearchShown] = useState(false);
	const isFieldShown = isSearchShown || Boolean(inputValue);

	const count = (value: number) =>
		value > 0 && <span className="text-gray-500 tabular-nums">{value}</span>;

	return (
		<header className="relative z-40 bg-white px-4 sm:px-6 lg:px-8">
			<div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-x-2 gap-y-2 py-3">
				<Link
					href={localizePath('/', navigation.locale)}
					className="mr-auto flex min-w-0 items-center gap-3 text-lg font-medium text-gray-900 sm:text-xl"
				>
					{brand.scenery?.mark && (
						<img src={brand.scenery.mark} alt="" aria-hidden className="w-11 shrink-0 sm:w-14" />
					)}
					<span className="truncate">{brand.name}</span>
				</Link>

				<div
					ref={searchBox.containerRef}
					className={cn(
						'relative order-last w-full items-center md:order-none md:flex md:w-64 lg:w-80',
						isFieldShown ? 'flex' : 'hidden',
					)}
				>
					<div
						className={cn(
							'flex h-11 w-full items-center rounded-full bg-gray-100 pr-1.5 pl-5',
							searchBox.open && SEARCH_FIELD_DIM,
						)}
					>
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
							className="min-w-0 flex-1 bg-transparent text-base text-gray-900 placeholder-gray-500 focus:outline-none"
						/>
						{inputValue && (
							<button
								type="button"
								onClick={() => setInputValue('')}
								className="flex size-9 items-center justify-center rounded-full text-gray-500 hover:text-gray-900"
								aria-label={translate('common.clearSearch')}
							>
								<X className="size-4" />
							</button>
						)}
						<button
							type="button"
							onClick={handleSubmitSearch}
							className="flex size-9 items-center justify-center rounded-full text-gray-900 hover:bg-gray-200"
							aria-label={translate('header.search')}
						>
							<Search className="size-4.5" strokeWidth={1.75} />
						</button>
					</div>
					<SearchDropdown box={searchBox} />
				</div>

				<button
					type="button"
					onClick={() => setSearchShown((shown) => !shown)}
					aria-label={translate('header.search')}
					aria-expanded={isFieldShown}
					className="flex size-10 items-center justify-center rounded-full text-gray-900 hover:bg-gray-100 md:hidden"
				>
					<Search className="size-5" strokeWidth={1.75} />
				</button>
				<LanguageMenu />

				<nav className="hidden shrink-0 items-center gap-1 md:flex">
					{!isHydrated || isUserLoading ? (
						<AuthSkeleton hint={authHint} />
					) : user ? (
						<>
							<Link href={localizePath('/favorites', navigation.locale)} className={navLink}>
								{translate('header.favorites')} {count(myFavoritesCount)}
							</Link>
							<Link href={localizePath('/bookings', navigation.locale)} className={navLink}>
								{translate('header.bookings')} {count(myBookingsCount)}
							</Link>
							<Link href={localizePath('/profile', navigation.locale)} className={pill}>
								{user.name.split(' ')[0].trim().length <= 10
									? user.name.split(' ')[0]
									: translate('header.profile')}
							</Link>
						</>
					) : (
						<>
							<Link
								href={localizePath('/about', navigation.locale)}
								className={cn(navLink, 'hidden lg:flex')}
							>
								{translate('header.aboutUs')}
							</Link>
							<button type="button" onClick={() => openModal(ModalType.Login)} className={pill}>
								{translate('header.logIn')}
							</button>
							<button
								type="button"
								onClick={() => openModal(ModalType.Register)}
								className={cn(pill, 'bg-gray-900 text-white hover:bg-gray-700')}
							>
								{translate('header.signUp')}
							</button>
						</>
					)}
				</nav>
			</div>
		</header>
	);
}
