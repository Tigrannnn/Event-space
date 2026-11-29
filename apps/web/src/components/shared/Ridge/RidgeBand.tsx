'use client';

import { cn } from '@/utils/cn';
import { ridgeTone } from '@/utils/ridge';
import { RidgeArt } from './RidgeArt';

interface RidgeBandProps {
	slug?: string | null;
	isTall?: boolean;
	className?: string;
}

export function RidgeBand({ slug, isTall = false, className }: RidgeBandProps) {
	return (
		<div
			aria-hidden
			style={ridgeTone(slug)}
			className={cn('ridge-scene ridge-band', isTall && 'ridge-band-tall', className)}
		>
			<RidgeArt />
		</div>
	);
}
