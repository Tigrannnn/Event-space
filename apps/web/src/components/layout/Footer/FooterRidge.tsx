'use client';

import Link from 'next/link';
import { getCategoryTranslation } from '@event-space/shared';
import { useCategories } from '@/features/categories/hooks/useCategories';
import { useTranslation } from '@/hooks/translation';
import { localizePath } from '@/lib/i18n/config';
import { useBrand } from '@/providers/BrandProvider';
import ContactIcons from '../Header/ContactIcons';

const link = 'transition-colors hover:text-gray-900';

export default function FooterRidge() {
	const translate = useTranslation();
	const locale = translate.locale;
	const brand = useBrand();
	const { data: categories } = useCategories();

	return (
		<footer className="mt-10 bg-white px-4 pt-6 pb-24 text-base text-gray-500 sm:px-6 md:pb-10 lg:px-8">
			<div className="mx-auto max-w-[1280px] border-t border-gray-200 pt-10">
				<div className="flex flex-wrap items-center justify-between gap-6">
					<span className="flex items-center gap-3 text-xl font-medium text-gray-900">
						{brand.scenery?.mark && <img src={brand.scenery.mark} alt="" aria-hidden className="w-14" />}
						{brand.name}
					</span>
					<ContactIcons />
				</div>

				{categories && categories.length > 0 && (
					<nav className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-lg text-gray-900">
						{categories.map((category) => (
							<Link
								key={category.id}
								href={localizePath(`/category/${category.slug}`, locale)}
								className="hover:underline hover:underline-offset-4"
							>
								{getCategoryTranslation(category, locale).name}
							</Link>
						))}
					</nav>
				)}

				<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<p>
						© {new Date().getFullYear()} {brand.name}
					</p>
					<nav className="flex flex-wrap gap-x-7 gap-y-2">
						<Link href={localizePath('/about', locale)} className={link}>
							{translate('about.title')}
						</Link>
						<Link href={localizePath('/terms', locale)} className={link}>
							{translate('legal.terms.title')}
						</Link>
						<Link href={localizePath('/privacy', locale)} className={link}>
							{translate('legal.privacy.title')}
						</Link>
						{brand.contact.email && (
							<a href={`mailto:${brand.contact.email}`} className={link}>
								{brand.contact.email}
							</a>
						)}
					</nav>
				</div>
			</div>
		</footer>
	);
}
