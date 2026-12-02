'use client';

import type { AuthHint } from '@/hooks/authHint/useAuthHint';
import { useSkinNav } from '@/hooks/skinNav';
import { useTranslation } from '@/hooks/translation';

export function AuthSkeletonListing({ hint }: { hint: AuthHint }) {
	const translate = useTranslation();
	const { favoritesLabel, bookingsLabel } = useSkinNav();

	if (hint === 'user') {
		return (
			<div aria-hidden className="flex animate-pulse items-center gap-1 select-none">
				{[favoritesLabel, bookingsLabel].map((label) => (
					<span
						key={label}
						className="flex min-w-16 flex-col items-center gap-0.5 px-3 py-1.5 text-[11px] font-medium"
					>
						<span className="size-5 rounded bg-white/25" />
						<span className="relative text-transparent">
							{label}
							<span className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-sm bg-white/25" />
						</span>
					</span>
				))}
				<span className="ml-1 flex items-center gap-2 rounded-md border border-white/30 py-1.5 pr-4 pl-1.5 text-sm font-medium">
					<span className="size-7 rounded bg-white/25" />
					<span className="relative text-transparent">
						{translate('header.profile')}
						<span className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-sm bg-white/25" />
					</span>
				</span>
			</div>
		);
	}

	return (
		<div aria-hidden className="flex animate-pulse items-center gap-1 select-none">
			<span className="relative rounded-md bg-white/25 px-4 py-2 text-sm font-semibold text-transparent">
				{translate('header.signUp')}
				<span className="absolute inset-x-4 top-1/2 h-2.5 -translate-y-1/2 rounded-sm bg-white/30" />
			</span>
			<span className="relative rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-transparent">
				{translate('header.logIn')}
				<span className="absolute inset-x-4 top-1/2 h-2.5 -translate-y-1/2 rounded-sm bg-white/25" />
			</span>
		</div>
	);
}
