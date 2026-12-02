import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export function ghostTone(onDark = false): string {
	return onDark ? 'bg-white/25' : 'bg-gray-200 dark:bg-neutral-800';
}

export function AuthGhost({ className, children }: { className?: string; children: ReactNode }) {
	return (
		<div
			aria-hidden
			className={cn('pointer-events-none flex animate-pulse items-center select-none', className)}
		>
			{children}
		</div>
	);
}

export function GhostLabel({
	children,
	tone,
	bar = 'h-2.5',
}: {
	children: ReactNode;
	tone: string;
	bar?: string;
}) {
	return (
		<span className="relative text-transparent">
			{children}
			<span className={cn('absolute inset-x-0 top-1/2 -translate-y-1/2 rounded-sm', bar, tone)} />
		</span>
	);
}

export function GhostShape({ className }: { className: string }) {
	return <span className={cn('block shrink-0', className)} />;
}
