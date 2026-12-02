'use client';

import { useState, type ReactNode } from 'react';
import { SlidersHorizontalIcon } from 'lucide-react';
import { useTranslation } from '@/hooks/translation';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/primitives/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/primitives/popover';
import { HorizontalScroll } from '@/components/ui/HorizontalScroll';
import { FilterPopoverActions, FilterTriggerButton } from '@/components/filters';
import { CategoryFilterSection } from './CategoryFilterSection';
import { DateRangeFilterSection } from './DateRangeFilterSection';
import { DifficultyFilterSection } from './DifficultyFilterSection';
import { EventsFiltersDrawer } from './EventsFiltersDrawer';
import { FiltersBody } from './FiltersBody';
import { GuestsFilterSection } from './GuestsFilterSection';
import { PriceRangeFilterSection } from './PriceRangeFilterSection';
import { countActiveFilters, createEmptyFilters } from './filter-utils';
import { useDraftFilters } from './useDraftFilters';
import type { EventsFiltersBarProps } from './types';

function useReset({ filters, onFiltersChange }: EventsFiltersBarProps) {
	const translate = useTranslation();
	const hasActive = countActiveFilters(filters) > 0;

	const resetButton = hasActive ? (
		<Button
			type="button"
			variant="ghost"
			size="sm"
			className="h-9 shrink-0 text-gray-600 hover:text-red-600 dark:text-gray-300 dark:hover:text-red-400"
			onClick={() => onFiltersChange(createEmptyFilters())}
		>
			{translate('filters.reset')}
		</Button>
	) : null;

	return { hasActive, resetButton };
}

function Categories({
	categories,
	filters,
	onFiltersChange,
	isLoadingCategories,
}: EventsFiltersBarProps) {
	const translate = useTranslation();

	if (isLoadingCategories) {
		return <span className="text-sm text-gray-500">{translate('common.loading')}</span>;
	}

	return (
		<CategoryFilterSection categories={categories} filters={filters} onFiltersChange={onFiltersChange} />
	);
}

function Fields(props: EventsFiltersBarProps) {
	const { filters, onFiltersChange, priceBounds } = props;

	return (
		<>
			<DateRangeFilterSection filters={filters} onFiltersChange={onFiltersChange} />
			<GuestsFilterSection filters={filters} onFiltersChange={onFiltersChange} />
			<DifficultyFilterSection filters={filters} onFiltersChange={onFiltersChange} />
			<PriceRangeFilterSection filters={filters} priceBounds={priceBounds} onFiltersChange={onFiltersChange} />
		</>
	);
}

function Shell({ className, children }: { className?: string; children: ReactNode }) {
	return (
		<div
			className={cn(
				'sticky top-0 z-30 -mx-4 mb-4 border-b px-4 py-2.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8',
				className,
			)}
		>
			{children}
		</div>
	);
}

const TABS =
	'flex min-w-0 max-w-full items-center overflow-x-auto [&>div]:gap-7 [&_button]:h-9 [&_button]:rounded-none [&_button]:border-0 [&_button]:border-b-2 [&_button]:border-transparent [&_button]:bg-transparent [&_button]:px-0 [&_button]:text-gray-500 [&_button]:shadow-none [&_button:hover]:border-gray-300 [&_button:hover]:bg-transparent [&_button:hover]:text-gray-900 [&_button[data-active=true]]:border-gray-900 [&_button[data-active=true]]:bg-transparent [&_button[data-active=true]]:font-semibold [&_button[data-active=true]]:text-gray-900 dark:[&_button]:text-gray-400 dark:[&_button:hover]:text-gray-100 dark:[&_button[data-active=true]]:border-gray-100 dark:[&_button[data-active=true]]:text-gray-100';

const CAPSULE =
	'flex items-stretch divide-x divide-gray-200 rounded-full border border-gray-300 bg-white shadow-sm dark:divide-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 [&_button]:h-12 [&_button]:rounded-none [&_button]:border-0 [&_button]:bg-transparent [&_button]:px-6 [&_button]:shadow-none [&_button]:ring-0 [&_button:first-child]:rounded-l-full [&_button:last-child]:rounded-r-full [&_button:hover]:bg-gray-100 [&_button[data-active=true]]:bg-gray-100 [&_button[data-active=true]]:font-semibold dark:[&_button:hover]:bg-neutral-800 dark:[&_button[data-active=true]]:bg-neutral-800';

export function MinimalFiltersBar(props: EventsFiltersBarProps) {
	const { resetButton } = useReset(props);

	return (
		<Shell className="border-gray-200 bg-white/95 dark:border-neutral-800 dark:bg-neutral-950/95">
			<div className="md:hidden">
				<EventsFiltersDrawer {...props} />
			</div>

			<div className="mx-auto hidden max-w-[1336px] flex-col items-center gap-3 md:flex">
				<div className={TABS}>
					<Categories {...props} />
				</div>
				<div className="flex items-center gap-3">
					<div className={CAPSULE}>
						<Fields {...props} />
					</div>
					{resetButton}
				</div>
			</div>
		</Shell>
	);
}

export function MarketFiltersBar(props: EventsFiltersBarProps) {
	const translate = useTranslation();
	const [panelOpen, setPanelOpen] = useState(false);
	const [sheetOpen, setSheetOpen] = useState(false);
	const { draft, setDraft, activeCount, canReset, apply, reset } = useDraftFilters(
		props.filters,
		props.onFiltersChange,
		panelOpen,
		() => setPanelOpen(false),
	);
	const { resetButton } = useReset(props);

	const label =
		activeCount > 0 ? `${translate('filters.filters')} · ${activeCount}` : translate('filters.filters');

	return (
		<Shell className="border-gray-200/70 bg-gray-50/90 shadow-sm dark:border-gray-700/70 dark:bg-gray-900/85">
			<div className="mx-auto max-w-[1400px]">
				<div className="md:hidden">
					<HorizontalScroll
						className="min-h-11 items-center gap-2"
						fadeClassName="from-gray-50 dark:from-gray-900"
					>
						<EventsFiltersDrawer {...props} open={sheetOpen} onOpenChange={setSheetOpen} />
						<Categories {...props} />
					</HorizontalScroll>
				</div>

				<div className="hidden items-center gap-3 md:flex">
					<div className="min-w-0 flex-1 overflow-x-auto">
						<Categories {...props} />
					</div>
					<div className="flex shrink-0 items-center gap-2">
						{resetButton}
						<Popover open={panelOpen} onOpenChange={setPanelOpen}>
							<PopoverTrigger asChild>
								<FilterTriggerButton isActive={activeCount > 0}>
									<SlidersHorizontalIcon className="size-4" />
									{label}
								</FilterTriggerButton>
							</PopoverTrigger>
							<PopoverContent
								align="end"
								className="filter-panel text-foreground max-h-[75vh] w-[26rem] overflow-y-auto rounded-3xl p-5 shadow-lg dark:text-white"
							>
								<div className="space-y-6">
									<FiltersBody {...props} filters={draft} onFiltersChange={setDraft} showCategories={false} />
								</div>
								<FilterPopoverActions onApply={apply} onReset={canReset ? reset : undefined} />
							</PopoverContent>
						</Popover>
					</div>
				</div>
			</div>
		</Shell>
	);
}

export function DrawerFiltersBar(props: EventsFiltersBarProps) {
	const translate = useTranslation();
	const [open, setOpen] = useState(false);
	const { resetButton } = useReset(props);
	const activeCount = countActiveFilters(props.filters);

	return (
		<Shell className="border-gray-200/60 bg-transparent backdrop-blur-xl dark:border-white/10 dark:bg-transparent">
			<div className="mx-auto max-w-[1400px]">
				<HorizontalScroll className="min-h-11 items-center gap-2.5" fadeClassName="from-transparent">
					<FilterTriggerButton isActive={activeCount > 0} showChevron={false} onClick={() => setOpen(true)}>
						<SlidersHorizontalIcon className="size-4" />
						{activeCount > 0
							? `${translate('filters.filters')} · ${activeCount}`
							: translate('filters.filters')}
					</FilterTriggerButton>
					<div className="h-6 w-px shrink-0 bg-gray-300/60 dark:bg-white/15" />
					<Categories {...props} />
					{resetButton}
				</HorizontalScroll>
			</div>

			<EventsFiltersDrawer {...props} open={open} onOpenChange={setOpen} showTrigger={false} />
		</Shell>
	);
}

export function SoftFiltersBar(props: EventsFiltersBarProps) {
	const { resetButton } = useReset(props);

	return (
		<Shell className="border-transparent bg-transparent">
			<div className="md:hidden">
				<EventsFiltersDrawer {...props} />
			</div>

			<div className="mx-auto hidden max-w-[1280px] space-y-3 md:block">
				<div className="flex flex-wrap items-center gap-2 rounded-3xl bg-white p-2.5 shadow-md ring-1 ring-black/5 dark:bg-gray-800 dark:ring-white/10">
					<Fields {...props} />
					{resetButton}
				</div>
				<div className="flex items-center gap-2 overflow-x-auto px-1">
					<Categories {...props} />
				</div>
			</div>
		</Shell>
	);
}

export function ListingFiltersSidebar(props: EventsFiltersBarProps) {
	const translate = useTranslation();
	const { hasActive } = useReset(props);

	return (
		<aside className="sticky top-4 hidden w-72 shrink-0 self-start rounded-lg border border-gray-200 bg-white p-4 lg:block dark:border-neutral-800 dark:bg-neutral-900">
			<div className="mb-4 flex items-center justify-between">
				<h2 className="text-base font-bold text-gray-900 dark:text-white">{translate('filters.filters')}</h2>
				{hasActive && (
					<button
						type="button"
						onClick={() => props.onFiltersChange(createEmptyFilters())}
						className="text-primary text-sm font-medium hover:underline"
					>
						{translate('filters.reset')}
					</button>
				)}
			</div>
			<div className="max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto overflow-x-hidden pr-1">
				<FiltersBody {...props} />
			</div>
		</aside>
	);
}
