'use client';

import { useState } from 'react';
import { useTranslation } from '@/hooks/translation';
import { FiltersDrawer } from '@/components/filters';
import { FiltersBody } from './FiltersBody';
import { useDraftFilters } from './useDraftFilters';
import type { EventsFiltersBarProps } from './types';

interface EventsFiltersDrawerProps extends EventsFiltersBarProps {
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	showTrigger?: boolean;
}

export function EventsFiltersDrawer({
	categories,
	priceBounds,
	filters,
	onFiltersChange,
	isLoadingCategories = false,
	open,
	onOpenChange,
	showTrigger = true,
}: EventsFiltersDrawerProps) {
	const translate = useTranslation();

	const [internalOpen, setInternalOpen] = useState(false);
	const isControlled = open !== undefined;
	const isOpen = isControlled ? open : internalOpen;

	const setOpen = (next: boolean) => {
		if (!isControlled) setInternalOpen(next);
		onOpenChange?.(next);
	};

	const { draft, setDraft, activeCount, canReset, apply, reset } = useDraftFilters(
		filters,
		onFiltersChange,
		isOpen,
		() => setOpen(false),
	);

	return (
		<FiltersDrawer
			activeCount={activeCount}
			canReset={canReset}
			onApply={apply}
			onReset={reset}
			applyLabel={translate('filters.showTours')}
			open={isOpen}
			onOpenChange={setOpen}
			showTrigger={showTrigger}
		>
			<FiltersBody
				categories={categories}
				priceBounds={priceBounds}
				filters={draft}
				onFiltersChange={setDraft}
				isLoadingCategories={isLoadingCategories}
			/>
		</FiltersDrawer>
	);
}
