'use client';

import { useEffect } from 'react';
import clientApi from '@/lib/client.api';
import { useCurrentUser } from '@/features/users';
import { usePathname } from 'next/navigation';
import { platformFromReferrer } from '@event-space/shared';
import { stripLocaleFromPathname } from '@/lib/i18n/config';
import { tourIdFromPath, trackAnalytics } from '@/utils/analytics';
import { onHumanSignal } from '@/utils/humanSignal';
import { readSourceRef, refFromSearch, rememberSourceRef, withoutSourceParams } from '@/utils/sourceRef';

let arrivalHandled = false;
const usersWithSource = new Set<string>();

function rememberArrival() {
	if (arrivalHandled) return;
	arrivalHandled = true;

	const source =
		refFromSearch(window.location.search) ?? platformFromReferrer(document.referrer, window.location.hostname);
	if (source) rememberSourceRef(source);
}

export default function SourceRefTracker() {
	const pathname = usePathname();
	const { data: user, isLoading: isUserLoading } = useCurrentUser();
	const isAdmin = user?.role === 'ADMIN';

	useEffect(() => {
		rememberArrival();

		const cleanUrl = withoutSourceParams(window.location.href);
		if (cleanUrl !== window.location.href) window.history.replaceState(null, '', cleanUrl);
	}, [pathname]);

	useEffect(() => {
		if (isUserLoading || isAdmin || stripLocaleFromPathname(pathname).startsWith('/admin')) return;

		return onHumanSignal(() => {
			trackAnalytics('VISIT');
			const tourId = tourIdFromPath(pathname);
			if (tourId) trackAnalytics('TOUR_VIEW', tourId);
		});
	}, [pathname, isUserLoading, isAdmin]);

	useEffect(() => {
		if (!user || user.role === 'ADMIN' || usersWithSource.has(user.id)) return;
		usersWithSource.add(user.id);
		rememberArrival();
		void clientApi
			.post('/analytics/user-source', { ref: readSourceRef() })
			.catch(() => usersWithSource.delete(user.id));
	}, [user]);

	return null;
}
