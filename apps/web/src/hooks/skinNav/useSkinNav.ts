'use client';

import { Bookmark, CalendarCheck, ClipboardList, Compass, Heart, Luggage, Ticket, type LucideIcon } from 'lucide-react';
import type { BrandSkin } from '@event-space/shared';
import { useTranslation } from '@/hooks/translation';
import type { MessageKey } from '@/lib/i18n/messages';
import { useSkin } from '@/providers/BrandProvider';

export type FavoritesCopyKey = 'added' | 'removed' | 'failed' | 'add' | 'remove' | 'title' | 'empty' | 'subtitle' | 'browse';

const SAVED_SKINS: readonly BrandSkin[] = ['minimal', 'capsule'];
const TRIPS_SKINS: readonly BrandSkin[] = ['soft', 'capsule'];

const BOOKINGS_ICONS: Partial<Record<BrandSkin, LucideIcon>> = {
	listing: CalendarCheck,
	soft: Luggage,
	drawer: CalendarCheck,
	market: ClipboardList,
	capsule: Compass,
};

export function useSkinNav() {
	const skin = useSkin();
	const translate = useTranslation();
	const isSaved = SAVED_SKINS.includes(skin);
	const isTrips = TRIPS_SKINS.includes(skin);

	const favoritesKey = (key: FavoritesCopyKey) => `${isSaved ? 'saved' : 'favorites'}.${key}` as MessageKey;

	return {
		isSaved,
		FavoritesIcon: isSaved ? Bookmark : Heart,
		BookingsIcon: BOOKINGS_ICONS[skin] ?? Ticket,
		favoritesLabel: translate(isSaved ? 'header.saved' : 'header.favorites'),
		bookingsLabel: translate(isTrips ? 'header.trips' : 'header.bookings'),
		favoritesKey,
		favoritesText: (key: FavoritesCopyKey) => translate(favoritesKey(key)),
	};
}
