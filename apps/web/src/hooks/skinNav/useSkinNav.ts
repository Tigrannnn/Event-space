'use client';

import { Bookmark, CalendarCheck, CalendarClock, ClipboardList, Heart, Ticket, TicketCheck, type LucideIcon } from 'lucide-react';
import type { BrandSkin } from '@event-space/shared';
import { useTranslation } from '@/hooks/translation';
import type { MessageKey } from '@/lib/i18n/messages';
import { useSkin } from '@/providers/BrandProvider';

export type FavoritesCopyKey = 'added' | 'removed' | 'failed' | 'add' | 'remove' | 'title' | 'empty' | 'subtitle' | 'browse';

const SAVED_SKINS: readonly BrandSkin[] = ['minimal', 'capsule'];

const BOOKINGS_ICONS: Partial<Record<BrandSkin, LucideIcon>> = {
	listing: CalendarCheck,
	soft: CalendarClock,
	drawer: CalendarCheck,
	market: ClipboardList,
	capsule: TicketCheck,
};

export function useSkinNav() {
	const skin = useSkin();
	const translate = useTranslation();
	const isSaved = SAVED_SKINS.includes(skin);

	const favoritesKey = (key: FavoritesCopyKey) => `${isSaved ? 'saved' : 'favorites'}.${key}` as MessageKey;

	return {
		isSaved,
		FavoritesIcon: isSaved ? Bookmark : Heart,
		BookingsIcon: BOOKINGS_ICONS[skin] ?? Ticket,
		favoritesLabel: translate(isSaved ? 'header.saved' : 'header.favorites'),
		bookingsLabel: translate('header.bookings'),
		favoritesKey,
		favoritesText: (key: FavoritesCopyKey) => translate(favoritesKey(key)),
	};
}
