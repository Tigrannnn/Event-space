'use client';

import { useTranslation } from '@/hooks/translation';
import { CategoryFilterSection } from './CategoryFilterSection';
import { DateRangeFilterSection } from './DateRangeFilterSection';
import { DifficultyFilterSection } from './DifficultyFilterSection';
import { GuestsFilterSection } from './GuestsFilterSection';
import { PriceRangeFilterSection } from './PriceRangeFilterSection';
import type { EventsFiltersBarProps } from './types';

interface FiltersBodyProps extends EventsFiltersBarProps {
	showCategories?: boolean;
}

export function FiltersBody({
	categories,
	priceBounds,
	filters,
	onFiltersChange,
	isLoadingCategories = false,
	showCategories = true,
}: FiltersBodyProps) {
	const translate = useTranslation();

	return (
		<>
			{showCategories &&
				(isLoadingCategories ? (
					<p className="text-sm text-gray-500">{translate('common.loading')}</p>
				) : (
					<CategoryFilterSection
						categories={categories}
						filters={filters}
						onFiltersChange={onFiltersChange}
						layout="stacked"
					/>
				))}

			<div className="space-y-3">
				<p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{translate('filters.when')}</p>
				<DateRangeFilterSection
					filters={filters}
					onFiltersChange={onFiltersChange}
					numberOfMonths={1}
					variant="inline"
				/>
			</div>

			<DifficultyFilterSection filters={filters} onFiltersChange={onFiltersChange} variant="inline" />

			<GuestsFilterSection filters={filters} onFiltersChange={onFiltersChange} variant="inline" />

			<PriceRangeFilterSection
				filters={filters}
				priceBounds={priceBounds}
				onFiltersChange={onFiltersChange}
				variant="inline"
			/>
		</>
	);
}
