'use client';

import { useBrand } from '@/providers/BrandProvider';

export function RidgeArt() {
	const { scenery } = useBrand();

	return (
		<>
			<span className="ridge-sun" aria-hidden />
			{scenery && <img src={scenery.peak} alt="" aria-hidden className="ridge-peak" />}
		</>
	);
}
