'use client';

import {
	BanknoteIcon,
	CalendarDays,
	CalendarHeart,
	CalendarIcon,
	CalendarRange,
	Coins,
	Flame,
	Footprints,
	Gauge,
	Mountain,
	Tag,
	TrendingUp,
	UserRound,
	UsersIcon,
	UsersRound,
	Wallet,
	type LucideIcon,
} from 'lucide-react';
import type { BrandSkin } from '@event-space/shared';
import { useSkin } from '@/providers/BrandProvider';

export type FilterIconKind = 'date' | 'guests' | 'difficulty' | 'price';

const CLASSIC: Record<FilterIconKind, LucideIcon | null> = {
	date: CalendarIcon,
	guests: UsersIcon,
	difficulty: Mountain,
	price: BanknoteIcon,
};

const ICONS: Partial<Record<BrandSkin, Record<FilterIconKind, LucideIcon | null>>> = {
	minimal: { date: null, guests: null, difficulty: null, price: null },
	listing: { date: CalendarIcon, guests: UsersIcon, difficulty: Gauge, price: Wallet },
	soft: { date: CalendarDays, guests: UsersRound, difficulty: Footprints, price: Coins },
	market: { date: CalendarIcon, guests: UserRound, difficulty: Mountain, price: Tag },
	drawer: { date: CalendarRange, guests: UsersIcon, difficulty: TrendingUp, price: Wallet },
	capsule: { date: CalendarHeart, guests: UsersRound, difficulty: Flame, price: Coins },
};

export function FilterIcon({ kind, className }: { kind: FilterIconKind; className?: string }) {
	const skin = useSkin();
	const Icon = (ICONS[skin] ?? CLASSIC)[kind];

	return Icon ? <Icon className={className} /> : null;
}
