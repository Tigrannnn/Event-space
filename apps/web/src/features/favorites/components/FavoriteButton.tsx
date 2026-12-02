'use client';

import { useSkinNav } from '@/hooks/skinNav';
import { useToggleFavorite, useIsFavorite, useFavoriteIds } from '../hooks/useFavorites';
import { useCurrentUser } from '@/features/users';
import { cn } from '@/lib/utils';
import { ModalType, useModalStore } from '@/stores';
import { Skeleton } from '@/components/ui/Skeleton';
import { useSkin } from '@/providers/BrandProvider';

interface FavoriteButtonProps {
	eventId: string;
	className?: string;
	/** `plain` is for use on the page background; `overlay` for use on top of a photo. */
	variant?: 'overlay' | 'plain';
}

export function FavoriteButton({ eventId, className, variant = 'overlay' }: FavoriteButtonProps) {
	const skin = useSkin();
	const { FavoritesIcon, favoritesText } = useSkinNav();
	const isMinimal = skin === 'minimal';
	const isListing = skin === 'listing';
	const isMarket = skin === 'market';
	const isDrawer = skin === 'drawer';
	const { data: user, isLoading: isUserLoading } = useCurrentUser();
	const { isLoading: isFavoritesLoading } = useFavoriteIds();
	const isFavorite = useIsFavorite(eventId);
	const toggleFavorite = useToggleFavorite();
	const { openModal } = useModalStore();

	const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		e.stopPropagation();

		if (!user) {
			openModal(ModalType.Register);
			return;
		}

		toggleFavorite.mutate({ eventId, isFavorite });
	};

	if (isMinimal) {
		// No disc behind it: the outline sits straight on the photo, as a bare heart.
		return (
			<button
				type="button"
				onClick={handleClick}
				aria-label={isFavorite ? favoritesText('remove') : favoritesText('add')}
				aria-pressed={isFavorite}
				className={cn(
					'relative z-20 flex size-10 items-center justify-center transition-transform hover:scale-110 active:scale-95',
					className,
				)}
				disabled={isUserLoading || isFavoritesLoading}
			>
				{isUserLoading || (isFavoritesLoading && user) ? (
					<Skeleton className="size-5 rounded-full" />
				) : (
					<FavoritesIcon
						className={cn(
							'size-7 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] transition-colors',
							isFavorite
								? variant === 'plain'
									? 'fill-gray-900 stroke-gray-900 drop-shadow-none dark:fill-white dark:stroke-white'
									: 'fill-white stroke-white'
								: variant === 'plain'
									? 'fill-transparent stroke-gray-800 drop-shadow-none dark:stroke-gray-100'
									: 'fill-black/35 stroke-white stroke-[1.75]',
						)}
					/>
				)}
			</button>
		);
	}

	if (isListing) {
		// A small white tile with a square corner, the way a saved-property button sits on a photo.
		return (
			<button
				type="button"
				onClick={handleClick}
				aria-label={isFavorite ? favoritesText('remove') : favoritesText('add')}
				aria-pressed={isFavorite}
				className={cn(
					'relative z-20 flex size-9 items-center justify-center rounded-md border bg-white shadow-sm transition-colors hover:bg-gray-50 dark:bg-neutral-900 dark:hover:bg-neutral-800',
					isFavorite
						? 'border-primary text-primary'
						: 'border-gray-300 text-gray-700 dark:border-neutral-700 dark:text-gray-200',
					className,
				)}
				disabled={isUserLoading || isFavoritesLoading}
			>
				{isUserLoading || (isFavoritesLoading && user) ? (
					<Skeleton className="size-4 rounded" />
				) : (
					<FavoritesIcon className={cn('size-[18px]', isFavorite && 'fill-current')} strokeWidth={2} />
				)}
			</button>
		);
	}

	if (isDrawer) {
		// Frosted glass on the poster: the outline in white, a solid red heart once saved.
		return (
			<button
				type="button"
				onClick={handleClick}
				aria-label={isFavorite ? favoritesText('remove') : favoritesText('add')}
				aria-pressed={isFavorite}
				className={cn(
					'relative z-20 flex size-10 items-center justify-center rounded-full backdrop-blur-md transition-transform hover:scale-110 active:scale-95',
					variant === 'plain' ? 'bg-gray-100 dark:bg-neutral-800' : 'bg-black/30 hover:bg-black/45',
					className,
				)}
				disabled={isUserLoading || isFavoritesLoading}
			>
				{isUserLoading || (isFavoritesLoading && user) ? (
					<Skeleton className="size-4 rounded-full" />
				) : (
					<FavoritesIcon
						className={cn(
							'size-5 transition-colors',
							isFavorite
								? 'fill-red-500 stroke-red-500'
								: variant === 'plain'
									? 'fill-transparent stroke-gray-800 dark:stroke-gray-100'
									: 'fill-transparent stroke-white',
						)}
						strokeWidth={2}
					/>
				)}
			</button>
		);
	}

	if (skin === 'ridge') {
		return (
			<button
				type="button"
				onClick={handleClick}
				aria-label={isFavorite ? favoritesText('remove') : favoritesText('add')}
				aria-pressed={isFavorite}
				className={cn(
					'relative z-20 flex size-10 items-center justify-center rounded-full transition-colors',
					isFavorite
						? 'bg-primary'
						: variant === 'plain'
							? 'bg-gray-100 hover:bg-gray-200'
							: 'bg-white hover:bg-gray-100',
					className,
				)}
				disabled={isUserLoading || isFavoritesLoading}
			>
				{isUserLoading || (isFavoritesLoading && user) ? (
					<Skeleton className="size-4 rounded-full" />
				) : (
					<FavoritesIcon
						className={cn(
							'size-5',
							isFavorite ? 'fill-white stroke-white' : 'fill-transparent stroke-gray-900',
						)}
						strokeWidth={1.75}
					/>
				)}
			</button>
		);
	}

	if (skin === 'capsule') {
		// A white circle with the heart in the brand's colour; once saved the circle fills with that
		// colour and the heart turns white.
		return (
			<button
				type="button"
				onClick={handleClick}
				aria-label={isFavorite ? favoritesText('remove') : favoritesText('add')}
				aria-pressed={isFavorite}
				className={cn(
					'relative z-20 flex size-10 items-center justify-center rounded-full transition-all hover:scale-110 active:scale-95',
					isFavorite
						? 'bg-primary shadow-md shadow-primary/30'
						: variant === 'plain'
							? 'bg-(--capsule-wash)'
							: 'bg-white shadow-sm',
					className,
				)}
				disabled={isUserLoading || isFavoritesLoading}
			>
				{isUserLoading || (isFavoritesLoading && user) ? (
					<Skeleton className="size-4 rounded-full" />
				) : (
					<FavoritesIcon
						className={cn(
							'size-4.5 transition-colors',
							isFavorite ? 'fill-white stroke-white' : 'stroke-primary fill-transparent',
						)}
						strokeWidth={2.25}
					/>
				)}
			</button>
		);
	}

	if (isMarket) {
		// The marketplace heart: a flat white disc on the photo (grey on the page), an outline
		// that fills dark once saved.
		return (
			<button
				type="button"
				onClick={handleClick}
				aria-label={isFavorite ? favoritesText('remove') : favoritesText('add')}
				aria-pressed={isFavorite}
				className={cn(
					'relative z-20 flex size-9 items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95',
					variant === 'plain'
						? 'bg-gray-100 dark:bg-neutral-800'
						: 'bg-white/95 shadow-sm dark:bg-neutral-900/90',
					className,
				)}
				disabled={isUserLoading || isFavoritesLoading}
			>
				{isUserLoading || (isFavoritesLoading && user) ? (
					<Skeleton className="size-4 rounded-full" />
				) : (
					<FavoritesIcon
						className={cn(
							'size-5 transition-colors',
							isFavorite
								? 'fill-gray-900 stroke-gray-900 dark:fill-white dark:stroke-white'
								: 'fill-transparent stroke-gray-700 dark:stroke-gray-200',
						)}
						strokeWidth={2}
					/>
				)}
			</button>
		);
	}

	// 44px on touch — the smallest target a thumb hits reliably — and back to 40px from the
	// small breakpoint up, where a pointer does the aiming.
	return (
		<button
			type="button"
			onClick={handleClick}
			aria-label={isFavorite ? favoritesText('remove') : favoritesText('add')}
			className={cn(
				`relative z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/90 text-gray-700 shadow-sm backdrop-blur transition-all hover:scale-105 hover:bg-gray-200/80 hover:text-gray-300 sm:h-10 sm:w-10 dark:border-gray-700 dark:bg-gray-800/90 dark:text-gray-300 ${isFavorite ? 'dark:hover:text-rose-400' : 'dark:hover:text-gray-700'}`,
				isFavorite &&
					'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-400 dark:hover:bg-rose-900/60 dark:hover:text-rose-500',
				className,
			)}
			disabled={isUserLoading || isFavoritesLoading}
		>
			{isUserLoading || (isFavoritesLoading && user) ? (
				<Skeleton className="h-5 w-5 rounded-full" />
			) : (
				<FavoritesIcon className={cn('h-5 w-5 transition-all', isFavorite && 'fill-current')} />
			)}
		</button>
	);
}
