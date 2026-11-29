import { Skeleton } from '@/components/ui/Skeleton';

export default function BookingCardSkeletonListing() {
	return (
		<div className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white sm:flex-row dark:border-neutral-800 dark:bg-neutral-900">
			<Skeleton className="aspect-video w-full rounded-none sm:aspect-auto sm:w-60 sm:shrink-0" />
			<div className="flex flex-1 flex-col p-4 sm:p-6">
				<div className="mb-2 min-h-14">
					<Skeleton className="h-6 w-4/5 rounded" />
				</div>
				<div className="mb-4 flex items-start justify-between gap-3">
					<div className="space-y-2">
						<Skeleton className="h-6 w-40 rounded" />
						<Skeleton className="h-3 w-48 max-w-full rounded" />
					</div>
					<Skeleton className="size-9 shrink-0 rounded-lg" />
				</div>
				<div className="mb-4 space-y-3">
					<Skeleton className="h-4 w-1/2 rounded" />
					<Skeleton className="h-4 w-2/3 rounded" />
					<Skeleton className="h-3 w-3/5 rounded" />
				</div>
				<div className="mt-auto mb-4 flex items-center justify-between border-y border-gray-100 py-3 dark:border-neutral-800">
					<Skeleton className="h-5 w-20 rounded" />
					<Skeleton className="h-7 w-28 rounded" />
				</div>
				<div className="flex gap-2">
					<Skeleton className="h-9 flex-1 rounded-md" />
					<Skeleton className="h-9 w-10 rounded-md" />
				</div>
			</div>
		</div>
	);
}
