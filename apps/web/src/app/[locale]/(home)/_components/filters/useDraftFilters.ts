'use client';

import { useState } from 'react';
import { countActiveFilters, createEmptyFilters } from './filter-utils';
import type { EventsFiltersState } from './types';

export function useDraftFilters(
	filters: EventsFiltersState,
	onFiltersChange: (filters: EventsFiltersState) => void,
	isOpen: boolean,
	close: () => void,
) {
	const [draft, setDraft] = useState<EventsFiltersState>(filters);
	const activeCount = countActiveFilters(filters);
	const canReset = activeCount > 0 || countActiveFilters(draft) > 0;

	const [wasOpen, setWasOpen] = useState(isOpen);
	if (isOpen !== wasOpen) {
		setWasOpen(isOpen);
		if (isOpen) setDraft(filters);
	}

	const apply = () => {
		onFiltersChange(draft);
		close();
	};

	const reset = () => {
		const empty = createEmptyFilters();
		setDraft(empty);
		onFiltersChange(empty);
		close();
	};

	return { draft, setDraft, activeCount, canReset, apply, reset };
}
