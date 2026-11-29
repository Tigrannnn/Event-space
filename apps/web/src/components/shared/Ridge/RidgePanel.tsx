'use client';

import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { ridgeTone } from '@/utils/ridge';
import { RidgeArt } from './RidgeArt';

interface RidgePanelProps {
	slug?: string | null;
	children: ReactNode;
	className?: string;
}

export function RidgePanel({ slug, children, className }: RidgePanelProps) {
	return (
		<section style={ridgeTone(slug)} className={cn('ridge-scene ridge-mast', className)}>
			<RidgeArt />
			{children}
		</section>
	);
}
