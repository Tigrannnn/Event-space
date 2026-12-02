'use client';

import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { SlidersHorizontalIcon } from 'lucide-react';
import { useTranslation } from '@/hooks/translation';
import { useHydrated } from '@/hooks/hydration/useHydrated';
import { useSkin } from '@/providers/BrandProvider';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/primitives/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/primitives/dialog';
import {
	Sheet,
	SheetContent,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/primitives/sheet';

interface FiltersDrawerProps {
	activeCount: number;
	canReset?: boolean;
	onApply: () => void;
	onReset: () => void;
	children: ReactNode;
	applyLabel: string;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	showTrigger?: boolean;
}

export function FiltersDrawer({
	activeCount,
	canReset = activeCount > 0,
	onApply,
	onReset,
	children,
	applyLabel,
	open,
	onOpenChange,
	showTrigger = true,
}: FiltersDrawerProps) {
	const translate = useTranslation();
	const skin = useSkin();
	const isHydrated = useHydrated();
	const isModal = skin === 'ridge' || skin === 'market';
	const isFullScreen = skin === 'minimal';
	const isSidePanel = skin === 'drawer';
	const isFloating = skin === 'capsule';

	const label =
		activeCount > 0 ? `${translate('filters.filters')} · ${activeCount}` : translate('filters.filters');

	const defaultTrigger = (
		<Button
			type="button"
			variant="outline"
			size="sm"
			className="h-9 w-full rounded-lg border-gray-200/80 bg-white/90 font-medium shadow-sm md:hidden dark:bg-white/10 dark:text-white dark:border-gray-700/80"
		>
			<SlidersHorizontalIcon className="size-4 text-primary/80" />
			{label}
		</Button>
	);

	const floatingTrigger = (
		<button
			type="button"
			className="bg-primary fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] left-1/2 z-40 flex h-11 -translate-x-1/2 items-center gap-2 rounded-full px-5 text-sm font-bold text-white shadow-lg shadow-black/25 md:hidden"
		>
			<SlidersHorizontalIcon className="size-4" />
			{label}
		</button>
	);

	const footerButtons = (
		<>
			{canReset && (
				<Button
					type="button"
					variant="ghost"
					className="in-data-[skin=ridge]:h-11 in-data-[skin=ridge]:rounded-full in-data-[skin=ridge]:px-5 in-data-[skin=ridge]:text-base"
					onClick={onReset}
				>
					{translate('filters.reset')}
				</Button>
			)}
			<Button
				type="button"
				className="ml-auto in-data-[skin=ridge]:h-11 in-data-[skin=ridge]:rounded-full in-data-[skin=ridge]:px-6 in-data-[skin=ridge]:text-base"
				onClick={onApply}
			>
				{applyLabel}
			</Button>
		</>
	);

	if (isModal) {
		return (
			<Dialog open={open} onOpenChange={onOpenChange}>
				{showTrigger && <DialogTrigger asChild>{defaultTrigger}</DialogTrigger>}
				<DialogContent
					className="flex max-h-[85dvh] w-full max-w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-3xl bg-white p-0 shadow-2xl sm:max-w-lg dark:bg-neutral-950"
					showCloseButton
				>
					<div className="border-b border-gray-200/70 px-6 py-4 dark:border-gray-700/70">
						<DialogTitle className="text-lg font-semibold">{translate('filters.filters')}</DialogTitle>
					</div>

					<div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-5">{children}</div>

					<div className="flex items-center justify-between border-t border-gray-200/70 px-6 py-4 dark:border-gray-700/70">
						{footerButtons}
					</div>
				</DialogContent>
			</Dialog>
		);
	}

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			{showTrigger && !isFloating && <SheetTrigger asChild>{defaultTrigger}</SheetTrigger>}
			{showTrigger &&
				isFloating &&
				isHydrated &&
				createPortal(<SheetTrigger asChild>{floatingTrigger}</SheetTrigger>, document.body)}
			<SheetContent
				side={isSidePanel ? 'right' : 'bottom'}
				className={cn(
					'flex flex-col overflow-y-auto p-0 shadow-lg',
					isFullScreen
						? 'data-[side=bottom]:h-dvh max-h-none rounded-none border-0 bg-white dark:bg-neutral-950'
						: cn(
								'border-gray-200/80 bg-gray-50/95 backdrop-blur-md dark:border-gray-700/80 dark:bg-gray-900/95',
								isSidePanel
									? 'w-full max-w-md rounded-none border-l sm:max-w-md'
									: 'max-h-[80vh] rounded-t-3xl border-t',
							),
				)}
				showCloseButton
			>
				<SheetHeader className="border-b border-gray-200/70 px-4 py-4 dark:border-gray-700/70">
					<SheetTitle>{translate('filters.filters')}</SheetTitle>
				</SheetHeader>

				<div className="flex-1 space-y-6 overflow-y-auto px-4 py-5">{children}</div>

				<SheetFooter className="flex-row items-center justify-between border-t border-gray-200/70 bg-white/90 px-4 py-4 dark:border-gray-700/70 dark:bg-gray-900/90">
					{footerButtons}
				</SheetFooter>
			</SheetContent>
		</Sheet>
	);
}
