'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslation } from '@/hooks/translation';
import { parseFiltersFromSearchParams } from '@/app/[locale]/(home)/_components/filters/filter-utils';
import { RidgePanel } from './RidgePanel';

interface RidgeHomePanelProps {
	categorySlug?: string;
	title?: string;
}

export function RidgeHomePanel({ categorySlug, title }: RidgeHomePanelProps) {
	const translate = useTranslation();
	const searchParams = useSearchParams();
	const { categories } = parseFiltersFromSearchParams(searchParams);
	const slug = categorySlug ?? (categories.length === 1 ? categories[0] : null);

	return (
		<div className="mx-auto w-full max-w-[1280px] pt-1">
			<RidgePanel slug={slug}>
				<p className="max-w-[9ch] text-[clamp(40px,6vw,82px)] leading-none font-medium tracking-tight text-balance text-gray-900">
					{title ?? translate('common.toursHeadline')}
				</p>
			</RidgePanel>
		</div>
	);
}
