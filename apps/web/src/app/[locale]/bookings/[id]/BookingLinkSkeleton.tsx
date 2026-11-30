import { Skeleton } from '@/components/ui/Skeleton';
import BookingCardSkeletonListing from '@/features/bookings/components/BookingCard/BookingCardSkeletonListing';

export default function BookingLinkSkeleton() {
	return (
		<div className="mx-auto w-full max-w-xl px-4 py-8 in-data-[skin=listing]:max-w-4xl">
			<Skeleton className="mb-6 h-9 w-56 rounded" />
			<Skeleton className="h-96 w-full rounded-2xl in-data-[skin=listing]:hidden" />
			<div className="hidden in-data-[skin=listing]:block">
				<BookingCardSkeletonListing />
			</div>
		</div>
	);
}
