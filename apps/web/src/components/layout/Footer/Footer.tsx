'use client';

import { isFlatSkin } from '@/utils/skin';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localizePath } from '@/lib/i18n/config';
import { useTranslation } from '@/hooks/translation';
import { useBrand } from '@/providers/BrandProvider';
import { useCategories } from '@/features/categories/hooks/useCategories';
import { getCategoryTranslation } from '@event-space/shared';
import { useSkin } from '@/providers/BrandProvider';
import { cn } from '@/utils/cn';
import ContactIcons from '../Header/ContactIcons';
import FooterRidge from './FooterRidge';
import FooterCapsule from './FooterCapsule';

export default function Footer() {
	const translate = useTranslation();
	const brand = useBrand();
	const skin = useSkin();
	const isMinimal = isFlatSkin(skin);
	const isListing = skin === 'listing';
	const isSoft = skin === 'soft';
	const isMarket = skin === 'market';
	const isDrawer = skin === 'drawer';
	const onColor = isListing || isSoft;
	const muted = onColor
		? 'text-white/75'
		: isDrawer
			? 'text-gray-500 dark:text-white/60'
			: 'text-gray-500 dark:text-gray-400';
	const linkHover = onColor
		? 'hover:text-white hover:underline'
		: isDrawer
			? 'hover:text-gray-900 dark:hover:text-white'
			: 'hover:text-primary';
	const locale = translate.locale;
	const pathname = usePathname();
	const { data: categories } = useCategories();

	if (pathname.includes('/admin')) return null;

	if (skin === 'ridge') return <FooterRidge />;
	if (skin === 'capsule') return <FooterCapsule />;

	return (
		<footer
			className={cn(
				'mt-10 border-t border-gray-200 bg-white px-4 py-6 pb-20 md:pb-6 dark:border-gray-800 dark:bg-gray-900 in-data-[skin=minimal]:dark:border-neutral-800 in-data-[skin=minimal]:dark:bg-neutral-950',
				onColor &&
					'border-transparent bg-(--brand-bar) text-white dark:border-transparent dark:bg-(--brand-bar)',
				isSoft && 'mt-16 rounded-t-[2rem] sm:rounded-t-[2.5rem] sm:py-8',
				isDrawer &&
					'mt-16 rounded-t-[2.5rem] border-transparent bg-white/70 pt-10 text-gray-900 backdrop-blur-xl sm:px-8 sm:pt-14 sm:pb-8 dark:border-transparent dark:bg-neutral-900/80 dark:text-white',
				isMarket &&
					'mt-12 rounded-t-3xl border-transparent bg-gray-100 sm:py-8 dark:border-transparent dark:bg-neutral-900',
			)}
		>
			{isDrawer && (
				<p className="mx-auto mb-8 max-w-[1400px] text-4xl font-black tracking-tight sm:text-6xl">
					{brand.name}
				</p>
			)}

			{(isMinimal || isSoft || isMarket) && !isDrawer && (
				<div className={cn('mx-auto mb-4', isDrawer ? 'max-w-[1400px]' : 'max-w-7xl')}>
					<ContactIcons onDark={onColor} className={isMinimal ? '-ml-2.5' : undefined} />
				</div>
			)}

			{categories && categories.length > 0 && (
				<nav
					className={`mx-auto mb-5 flex ${isDrawer ? 'max-w-[1400px]' : 'max-w-7xl'} flex-wrap gap-x-5 gap-y-2 text-sm ${muted}`}
				>
					{categories.map((category) => (
						<Link
							key={category.id}
							href={localizePath(`/category/${category.slug}`, locale)}
							className={linkHover}
						>
							{getCategoryTranslation(category, locale).name}
						</Link>
					))}
				</nav>
			)}

			<div
				className={`mx-auto flex ${isDrawer ? 'max-w-[1400px]' : 'max-w-7xl'} flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between ${muted}`}
			>
				<p>
					© {new Date().getFullYear()} {brand.name}
				</p>
				<nav className="flex flex-wrap gap-x-5 gap-y-2">
					<Link href={localizePath('/about', locale)} className={linkHover}>
						{translate('about.title')}
					</Link>
					<Link href={localizePath('/terms', locale)} className={linkHover}>
						{translate('legal.terms.title')}
					</Link>
					<Link href={localizePath('/privacy', locale)} className={linkHover}>
						{translate('legal.privacy.title')}
					</Link>
					{brand.contact.email && (
						<a href={`mailto:${brand.contact.email}`} className={linkHover}>
							{brand.contact.email}
						</a>
					)}
				</nav>
			</div>
		</footer>
	);
}
