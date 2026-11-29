import { Skeleton } from '@/components/ui/Skeleton';
import EventCardSkeleton from '../(home)/_components/EventCardSkeleton';
import EventsGridSkeleton from '../(home)/_components/EventsGridSkeleton';

export default function FavoritesSkeleton() {
	return (
		<>
			<div className="min-h-full max-w-full px-4 py-8 in-data-[skin=listing]:hidden">
				<Skeleton className="mb-4 h-8 w-48 rounded" />
				<Skeleton className="mb-6 h-6 w-58 rounded" />
				<EventsGridSkeleton count={8} />
			</div>
			<div className="mx-auto hidden min-h-full w-full max-w-[1336px] px-4 py-6 in-data-[skin=listing]:block sm:px-6 lg:px-8">
				<div className="mb-8">
					<Skeleton className="h-9 w-52 rounded" />
					<Skeleton className="mt-3 h-4 w-72 max-w-full rounded" />
				</div>
				<div className="flex flex-col gap-4">
					{[1, 2, 3, 4].map((i) => (
						<EventCardSkeleton key={i} />
					))}
				</div>
			</div>
		</>
	);
}
