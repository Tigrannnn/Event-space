'use client';

import { Clock, Search, Tag, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';
import type { BrandSkin, SearchSuggestedEvent } from '@event-space/shared';
import { useSkin } from '@/providers/BrandProvider';
import { useTranslation } from '@/hooks/translation';
import { useFormatCurrency, useFormatDate } from '@/hooks/format';
import { EventImageWithFallback } from '@/features/events/components/EventImage';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/utils/cn';
import { ridgeTone } from '@/utils/ridge';
import type { SearchBox, SearchItem } from '../hooks/useSearchBox';

interface Look {
	panel: string;
	heading: string;
	row: string;
	rowActive: string;
	thumb: string;
	title: string;
	meta: string;
	price: string;
	icon: string;
	remove: string;
	thumbSize?: string;
}

const LOOK: Record<BrandSkin, Look> = {
	classic: {
		panel:
			'rounded-2xl border border-gray-100 bg-white py-2 shadow-2xl dark:border-gray-700 dark:bg-gray-800',
		heading:
			'px-5 pt-3 pb-1.5 text-xs font-semibold tracking-wide text-gray-400 uppercase dark:text-gray-500',
		row: 'flex w-full cursor-pointer items-center gap-3 px-5 py-2.5 text-left',
		rowActive: 'bg-gray-100 dark:bg-gray-700',
		thumb: 'rounded-xl',
		title: 'text-[15px] font-medium text-gray-900 dark:text-white',
		meta: 'text-xs text-gray-500 dark:text-gray-400',
		price: 'text-primary text-sm font-bold whitespace-nowrap',
		icon: 'text-gray-400',
		remove:
			'rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-gray-600 dark:hover:text-white',
	},
	minimal: {
		panel:
			'rounded-lg border border-gray-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-900',
		heading:
			'border-b border-gray-100 px-4 pt-3 pb-2 text-[11px] font-medium tracking-widest text-gray-500 uppercase dark:border-neutral-800 dark:text-gray-400',
		row: 'flex w-full cursor-pointer items-center gap-3 border-b border-gray-100 px-4 py-2.5 text-left last:border-b-0 dark:border-neutral-800',
		rowActive: 'bg-gray-50 dark:bg-neutral-800',
		thumb: 'rounded-sm',
		title: 'text-sm font-medium text-gray-900 dark:text-white',
		meta: 'text-xs text-gray-500 dark:text-gray-400',
		price: 'text-sm font-semibold whitespace-nowrap text-gray-900 tabular-nums dark:text-white',
		icon: 'text-gray-400',
		remove: 'p-1 text-gray-400 hover:text-gray-900 dark:hover:text-white',
	},
	listing: {
		panel:
			'overflow-hidden rounded-md border border-gray-300 bg-white shadow-xl dark:border-neutral-700 dark:bg-neutral-900',
		heading:
			'bg-gray-50 px-4 py-2 text-sm font-bold text-gray-900 dark:bg-neutral-800 dark:text-white',
		row: 'flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left',
		rowActive: 'bg-primary/10',
		thumb: 'rounded',
		title: 'text-sm font-semibold text-gray-900 dark:text-white',
		meta: 'text-xs text-gray-600 dark:text-gray-400',
		price: 'text-sm font-bold whitespace-nowrap text-gray-900 dark:text-white',
		icon: 'text-primary',
		remove:
			'rounded p-1 text-gray-500 hover:bg-gray-200 hover:text-gray-900 dark:hover:bg-neutral-700 dark:hover:text-white',
	},
	soft: {
		panel:
			'rounded-[1.75rem] bg-white p-2 shadow-2xl ring-1 ring-black/5 dark:bg-gray-800 dark:ring-white/10',
		heading: 'text-primary px-4 pt-3 pb-1 font-(family-name:--font-display) text-base font-semibold',
		row: 'flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-left',
		rowActive: 'bg-primary/10',
		thumb: 'rounded-xl',
		title: 'text-[15px] font-medium text-gray-900 dark:text-white',
		meta: 'text-xs text-gray-500 dark:text-gray-400',
		price:
			'from-primary to-accent bg-linear-to-r bg-clip-text font-(family-name:--font-display) text-base font-bold whitespace-nowrap text-transparent',
		icon: 'text-primary',
		remove:
			'rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white',
	},
	market: {
		panel:
			'overflow-hidden rounded-2xl border border-gray-200 bg-white py-1 shadow-xl dark:border-neutral-700 dark:bg-neutral-900',
		heading: 'px-4 pt-3 pb-1 text-base font-bold text-gray-900 dark:text-white',
		row: 'flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-left',
		rowActive: 'bg-gray-100 dark:bg-neutral-800',
		thumb: 'rounded-lg',
		title: 'text-[15px] font-medium text-gray-900 dark:text-white',
		meta: 'text-xs text-gray-500 dark:text-gray-400',
		price: 'text-sm font-bold whitespace-nowrap text-gray-900 dark:text-white',
		icon: 'text-gray-400',
		remove:
			'rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-neutral-700 dark:hover:text-white',
	},
	drawer: {
		panel:
			'overflow-hidden rounded-3xl border border-gray-200 bg-white py-1 shadow-xl dark:border-neutral-700 dark:bg-neutral-900',
		heading: 'px-4 pt-3 pb-1 text-base font-bold text-gray-900 dark:text-white',
		row: 'flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-left',
		rowActive: 'bg-gray-100 dark:bg-neutral-800',
		thumb: 'rounded-xl',
		title: 'text-[15px] font-medium text-gray-900 dark:text-white',
		meta: 'text-xs text-gray-500 dark:text-gray-400',
		price: 'text-sm font-bold whitespace-nowrap text-gray-900 dark:text-white',
		icon: 'text-gray-400',
		remove:
			'rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-neutral-700 dark:hover:text-white',
	},
	ridge: {
		panel: 'rounded-[30px] bg-white p-3 shadow-xl',
		heading: 'px-3 pt-4 pb-2 text-base text-gray-500',
		row: 'flex min-h-12 w-full cursor-pointer items-center gap-4 rounded-[22px] p-2.5 text-left',
		rowActive: 'bg-gray-100',
		thumb: 'rounded-[16px]',
		thumbSize: 'size-16',
		title: 'text-lg leading-snug font-medium text-gray-900',
		meta: 'text-base text-gray-500 tabular-nums',
		price: 'text-base whitespace-nowrap text-gray-900 tabular-nums',
		icon: 'text-gray-400',
		remove: 'rounded-full p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-900',
	},
	capsule: {
		panel: 'overflow-hidden rounded-[2rem] bg-white p-2 shadow-xl ring-1 ring-(--capsule-line)',
		heading: 'capsule-star text-primary px-4 pt-3 pb-1.5 text-sm font-extrabold',
		row: 'flex w-full cursor-pointer items-center gap-3 rounded-full py-1.5 pr-4 pl-1.5 text-left',
		rowActive: 'bg-(--capsule-wash)',
		thumb: 'rounded-full',
		title: 'text-primary text-[15px] font-bold',
		meta: 'text-xs font-medium text-gray-500',
		price: 'text-primary rounded-full bg-(--capsule-wash) px-3 py-1 text-sm font-extrabold whitespace-nowrap',
		icon: 'text-primary/50',
		remove: 'rounded-full p-1.5 text-gray-400 hover:bg-(--capsule-wash) hover:text-primary',
	},
};

/** Skins whose whole header stands out while the search is open, instead of just the field. */
const PLACEHOLDER_ROWS = 4;

function PlaceholderRows({ look }: { look: Look }) {
	return (
		<div aria-busy>
			<div className={look.heading}>
				<Skeleton className="h-4 w-32" />
			</div>
			{Array.from({ length: PLACEHOLDER_ROWS }, (_, index) => (
				<div key={index} className={cn(look.row, 'cursor-default')}>
					<Skeleton className={cn('shrink-0', look.thumbSize ?? 'size-11', look.thumb)} />
					<span className="flex min-w-0 flex-1 flex-col gap-2">
						<Skeleton className="h-3.5 w-3/5" />
						<Skeleton className="h-3 w-2/5" />
					</span>
					<Skeleton className="h-4 w-14" />
				</div>
			))}
		</div>
	);
}

const HEADER_STANDS_OUT: ReadonlySet<BrandSkin> = new Set(['listing', 'market', 'soft', 'capsule']);

/**
 * Takes the clicks meant for the page behind the search while it is open, so nothing in it can
 * be used until the search is closed. It sits under the header, so the logo and the language
 * switch still answer. Where the whole header stands out it also darkens the page; elsewhere
 * the page is darkened by the field itself (see SEARCH_FIELD_DIM).
 */
function SearchClickCatcher({ box, skin }: { box: SearchBox; skin: BrandSkin }) {
	return createPortal(
		<div
			aria-hidden
			className={cn('fixed inset-0 z-40', HEADER_STANDS_OUT.has(skin) && 'bg-black/55')}
			onMouseDown={box.close}
		/>,
		document.body,
	);
}

function pickName<T extends { locale: string }>(
	items: T[],
	locale: string,
	read: (item: T) => string,
): string {
	const match = items.find((item) => item.locale === locale) ?? items[0];
	return match ? read(match) : '';
}

function highlight(text: string, query: string): ReactNode {
	const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
	if (index < 0) return text;

	return (
		<>
			{text.slice(0, index)}
			<mark className="bg-transparent font-bold text-inherit">
				{text.slice(index, index + query.length)}
			</mark>
			{text.slice(index + query.length)}
		</>
	);
}

export function SearchDropdown({ box }: { box: SearchBox }) {
	const skin = useSkin();
	const look = LOOK[skin];
	const translate = useTranslation();
	const locale = translate.locale;
	const formatCurrency = useFormatCurrency();
	const { formatDateShort, formatDayMonth } = useFormatDate();
	const isRidge = skin === 'ridge';

	if (!box.open) return null;
	if (box.items.length === 0 && !box.isLoading) return <SearchClickCatcher box={box} skin={skin} />;

	const eventRow = (item: Extract<SearchItem, { kind: 'event' }>, index: number) => {
		const event: SearchSuggestedEvent = item.event;
		const title = pickName(event.translations, locale, (t) => t.title);
		const place = pickName(event.translations, locale, (t) => t.location);
		const isDiscounted = event.discountPercent > 0;
		const price = `${isDiscounted ? `${translate('event.priceFrom')} ` : ''}${formatCurrency(event.price)}`;
		const discount = isDiscounted && (
			<span className={cn('font-medium text-red-500 tabular-nums', !isRidge && 'text-xs')}>
				{translate('event.discountOff', { percent: event.discountPercent })}
			</span>
		);
		const meta = isRidge
			? [event.nextDate ? formatDayMonth(event.nextDate) : '', price]
			: [place, event.nextDate ? formatDateShort(event.nextDate) : ''];

		return (
			<Row key={item.key} look={look} box={box} item={item} index={index}>
				<span
					className={cn(
						'relative shrink-0 overflow-hidden bg-gray-100 dark:bg-gray-700',
						look.thumbSize ?? 'h-11 w-11',
						look.thumb,
					)}
				>
					<EventImageWithFallback src={event.imageUrl ?? ''} alt={title} />
				</span>
				<span className="min-w-0 flex-1">
					<span className={cn(isRidge ? 'line-clamp-2' : 'block truncate', look.title)}>
						{box.typing ? highlight(title, box.text) : title}
					</span>
					<span className={cn('block truncate', look.meta)}>
						{meta.filter(Boolean).join(isRidge ? ', ' : ' · ')}
						{isRidge && isDiscounted && <> {discount}</>}
					</span>
				</span>
				{!isRidge && (
					<span className="flex shrink-0 flex-col items-end">
						<span className={look.price}>{price}</span>
						{discount}
					</span>
				)}
			</Row>
		);
	};

	const hasHistory = box.items.some((item) => item.kind === 'history');
	const sections: { heading?: string; rows: ReactNode[]; isPills?: boolean }[] = [];
	const push = (heading: string | undefined, node: ReactNode) => {
		const last = sections[sections.length - 1];
		if (last && !last.isPills && last.heading === heading) last.rows.push(node);
		else sections.push({ heading, rows: [node] });
	};

	box.items.forEach((item, index) => {
		if (item.kind === 'history') {
			push(
				translate('search.recent'),
				<Row key={item.key} look={look} box={box} item={item} index={index}>
					<Clock className={cn('size-4 shrink-0', look.icon)} />
					<span className={cn('min-w-0 flex-1 truncate', look.title)}>
						{box.typing ? highlight(item.history.query, box.text) : item.history.query}
					</span>
					<span
						role="button"
						tabIndex={-1}
						aria-label={translate('search.removeRecent')}
						title={translate('search.removeRecent')}
						onClick={(event) => {
							event.stopPropagation();
							box.forgetHistory(item.history.id);
						}}
						className={cn('cursor-pointer', look.remove)}
					>
						<X className="size-4" />
					</span>
				</Row>,
			);
		} else if (item.kind === 'event') {
			push(
				!box.typing
					? translate('search.recommended')
					: isRidge && !hasHistory
						? undefined
						: translate('search.tours'),
				eventRow(item, index),
			);
		} else if (item.kind === 'category' && isRidge) {
			const pill = (
				<button
					key={item.key}
					type="button"
					role="option"
					aria-selected={box.activeIndex === index}
					tabIndex={-1}
					onMouseEnter={() => box.setActiveIndex(index)}
					onClick={() => box.choose(item)}
					style={ridgeTone(item.category.slug)}
					className={cn(
						'cursor-pointer rounded-full bg-(--c) px-5 py-2 text-base font-medium text-gray-900',
						box.activeIndex === index && 'ring-2 ring-gray-900 ring-inset',
					)}
				>
					{pickName(item.category.translations, locale, (t) => t.name)}
				</button>
			);
			const last = sections[sections.length - 1];
			if (last?.isPills) last.rows.push(pill);
			else sections.push({ rows: [pill], isPills: true });
		} else if (item.kind === 'category') {
			push(
				translate('search.categories'),
				<Row key={item.key} look={look} box={box} item={item} index={index}>
					<Tag className={cn('size-4 shrink-0', look.icon)} />
					<span className={cn('min-w-0 flex-1 truncate', look.title)}>
						{highlight(
							pickName(item.category.translations, locale, (t) => t.name),
							box.text,
						)}
					</span>
				</Row>,
			);
		} else {
			push(
				undefined,
				<Row key={item.key} look={look} box={box} item={item} index={index}>
					<Search className={cn('size-4 shrink-0', look.icon)} />
					<span className={cn('min-w-0 flex-1 truncate', look.title)}>
						{translate('search.searchFor', { query: item.query })}
					</span>
				</Row>,
			);
		}
	});

	return (
		<>
			<SearchClickCatcher box={box} skin={skin} />
			<div
				role="listbox"
				aria-label={translate('search.listLabel')}
				className={cn(
					'absolute top-full right-0 left-0 z-50 mt-2 max-h-[45dvh] overflow-y-auto text-left sm:max-h-[70dvh]',
					look.panel,
				)}
			>
				{box.items.length === 0 && <PlaceholderRows look={look} />}
				{box.nothingFound && (
					<p className={cn('px-5 py-3', look.meta)}>
						{translate('search.nothingFound', { query: box.text })}
					</p>
				)}
				{sections.map((section, index) => (
					<div key={`${section.heading ?? 'tail'}-${index}`}>
						{section.heading && <p className={look.heading}>{section.heading}</p>}
						{section.isPills ? (
							<div className="flex flex-wrap gap-2 p-2">{section.rows}</div>
						) : (
							section.rows
						)}
					</div>
				))}
			</div>
		</>
	);
}

function Row({
	look,
	box,
	item,
	index,
	children,
}: {
	look: Look;
	box: SearchBox;
	item: SearchItem;
	index: number;
	children: ReactNode;
}) {
	return (
		<div
			role="option"
			aria-selected={box.activeIndex === index}
			tabIndex={-1}
			onMouseEnter={() => box.setActiveIndex(index)}
			onClick={() => box.choose(item)}
			className={cn(look.row, box.activeIndex === index && look.rowActive)}
		>
			{children}
		</div>
	);
}
