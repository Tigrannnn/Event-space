'use client';

import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { localizePath } from '@/lib/i18n/config';
import { useCategories } from '@/features/categories/hooks/useCategories';
import { ModalType } from '@/stores';
import { SEARCH_FIELD_DIM, SEARCH_INPUT_PROPS, SearchDropdown } from '@/features/search';
import LanguageMenu from '@/components/ui/LanguageSwitcher/LanguageMenu';
import { cn } from '@/utils/cn';
import { AuthGhost, GhostLabel } from './AuthGhost';
import { useHeaderControls } from './useHeaderControls';

const navLink =
	'flex h-10 items-center gap-1.5 rounded-full px-4 text-base whitespace-nowrap text-gray-900 transition-colors hover:bg-gray-100';

const pill =
	'flex h-11 items-center rounded-full bg-gray-100 px-5 text-base font-medium whitespace-nowrap text-gray-900 transition-colors hover:bg-gray-200';

const SEARCH_LIMITS = { historyLimit: 3, recommendedLimit: 3, toursLimit: 4 };

export default function HeaderRidge() {
	const { data: categories } = useCategories();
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
	} = useHeaderControls({ ...SEARCH_LIMITS, categories });
	const [isSearchShown, setSearchShown] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);
	const isFieldShown = isSearchShown || Boolean(inputValue);

	const toggleSearch = () => {
		if (isFieldShown) {
			setSearchShown(false);
			return;
		}
		flushSync(() => setSearchShown(true));
		inputRef.current?.focus();
		searchBox.setOpen(true);
	};

	const count = (value: number) =>
		value > 0 && <span className="text-gray-500 tabular-nums">{value}</span>;

	const ghost =
		authHint === 'user' ? (
			<AuthGhost className="gap-1">
				{[translate('header.favorites'), translate('header.bookings')].map((label) => (
					<span key={label} className={navLink}>
						<GhostLabel tone="bg-gray-200" bar="h-3">
							{label}
						</GhostLabel>
					</span>
				))}
				<span className={pill}>
					<GhostLabel tone="bg-gray-200" bar="h-3">
						{translate('header.profile')}
					</GhostLabel>
				</span>
			</AuthGhost>
		) : (
			<AuthGhost className="gap-1">
				<span className={cn(navLink, 'hidden lg:flex')}>
					<GhostLabel tone="bg-gray-200" bar="h-3">
						{translate('header.aboutUs')}
					</GhostLabel>
				</span>
				<span className={pill}>
					<GhostLabel tone="bg-gray-200" bar="h-3">
						{translate('header.logIn')}
					</GhostLabel>
				</span>
				<span className={cn(pill, 'bg-gray-300 text-transparent')}>{translate('header.signUp')}</span>
			</AuthGhost>
		);

	return (
		<header className="relative z-40 bg-white px-4 sm:px-6 lg:px-8">
			<div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-x-2 gap-y-2 py-3 md:flex-nowrap">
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
						'relative order-last w-full items-center motion-reduce:transition-none md:order-none md:ml-4 md:flex md:w-auto md:min-w-0 md:flex-1 md:transition-[max-width] md:duration-300 md:ease-out',
						isFieldShown ? 'flex' : 'hidden',
						searchBox.open ? 'md:max-w-[560px]' : 'md:max-w-[360px]',
					)}
				>
					<div
						className={cn(
							'flex h-[50px] w-full items-center rounded-full bg-gray-100 pr-2 pl-6',
							searchBox.open && SEARCH_FIELD_DIM,
						)}
					>
						<input
							{...SEARCH_INPUT_PROPS}
							ref={inputRef}
							value={inputValue}
							onChange={(event) => {
								setInputValue(event.target.value);
								searchBox.setOpen(true);
							}}
							onFocus={() => searchBox.setOpen(true)}
							onKeyDown={handleKeyDown}
							placeholder={translate('header.searchPlaceholder')}
							className="min-w-0 flex-1 bg-transparent text-[17px] text-gray-900 placeholder-gray-500 focus:outline-none"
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
					onClick={toggleSearch}
					aria-label={translate('header.search')}
					aria-expanded={isFieldShown}
					className="flex size-10 items-center justify-center rounded-full text-gray-900 hover:bg-gray-100 md:hidden"
				>
					<Search className="size-5" strokeWidth={1.75} />
				</button>
				<div className={cn(searchBox.open && 'md:max-xl:hidden')}>
					<LanguageMenu />
				</div>

				<nav
					className={cn(
						'hidden shrink-0 items-center gap-1 md:flex',
						searchBox.open && 'md:max-xl:hidden',
					)}
				>
					{!isHydrated || isUserLoading ? (
						ghost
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
