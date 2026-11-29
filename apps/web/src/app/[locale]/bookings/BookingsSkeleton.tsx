import { Skeleton, SkeletonCard } from '@/components/ui/Skeleton';
import BookingCardSkeletonListing from '@/features/bookings/components/BookingCard/BookingCardSkeletonListing';

function BookingsSkeletonClassic() {
	return (
		<div className="min-h-full max-w-full px-4 py-8">
			{/* Header */}
			<Skeleton className="mb-6 h-10 w-48 rounded" />

			{/* Grid */}
			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{[1, 2, 3, 4].map((i) => (
					<SkeletonCard key={i} className="overflow-hidden rounded-2xl p-0 sm:rounded-3xl">
						{/* Image skeleton */}
						<Skeleton className="aspect-video w-full rounded-none" />

						{/* Content skeleton */}
						<div className="p-4 sm:p-6">
							{/* Title */}
							<Skeleton className="mb-2 h-6 w-full rounded" />
							<Skeleton className="mb-4 h-6 w-2/3 rounded" />

							{/* Info lines */}
							<div className="mb-4 space-y-2">
								<Skeleton className="h-4 w-full rounded" />
								<Skeleton className="h-4 w-3/4 rounded" />
							</div>

							{/* Price & Quantity */}
							<div className="mb-4 flex items-center justify-between border-t border-b border-gray-100 py-3 dark:border-gray-700">
								<Skeleton className="h-5 w-24 rounded" />
								<Skeleton className="h-6 w-16 rounded" />
							</div>

							{/* Buttons */}
							<div className="flex gap-2">
								<Skeleton className="h-9 flex-1 rounded-lg" />
								<Skeleton className="h-9 flex-1 rounded-lg" />
							</div>
						</div>
					</SkeletonCard>
				))}
			</div>
		</div>
	);
}

function BookingsSkeletonMinimal() {
	return (
		<div className="min-h-full max-w-full px-4 py-8">
			<Skeleton className="mb-6 h-10 w-48 rounded" />
			<div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
				{[1, 2, 3, 4].map((i) => (
					<div key={i}>
						<Skeleton className="aspect-video w-full rounded-2xl" />
						<Skeleton className="mt-3 h-6 w-4/5 rounded" />
						<Skeleton className="mt-2 h-4 w-1/2 rounded" />
						<Skeleton className="mt-2 h-4 w-2/3 rounded" />
						<div className="mt-4 flex gap-2">
							<Skeleton className="h-10 flex-1 rounded-full" />
							<Skeleton className="h-10 flex-1 rounded-full" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

function BookingsSkeletonListing() {
	return (
		<div className="mx-auto min-h-full w-full max-w-[1336px] px-4 py-6 sm:px-6 lg:px-8">
			<div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<Skeleton className="h-9 w-60 max-w-full rounded" />
				<div className="flex h-[38px] items-center gap-2 rounded-md border border-gray-300 bg-white px-3 md:w-48 dark:border-neutral-700 dark:bg-neutral-900">
					<Skeleton className="size-4 rounded" />
					<Skeleton className="h-3.5 w-20 rounded" />
				</div>
			</div>
			<div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
				{[1, 2, 3, 4].map((i) => (
					<BookingCardSkeletonListing key={i} />
				))}
			</div>
		</div>
	);
}

function BookingsSkeletonSoft() {
	return (
		<div className="mx-auto min-h-full w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
			<Skeleton className="mb-6 h-11 w-56 rounded-full" />
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 2xl:grid-cols-4">
				{[1, 2, 3, 4].map((i) => (
					<div key={i} className="rounded-3xl border border-gray-200/70 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
						<Skeleton className="aspect-video w-full rounded-2xl" />
						<div className="space-y-3 px-2 pt-4 pb-1">
							<Skeleton className="h-6 w-4/5 rounded" />
							<Skeleton className="h-4 w-1/2 rounded" />
							<Skeleton className="h-4 w-2/3 rounded" />
							<Skeleton className="h-10 w-full rounded-full" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

function BookingsSkeletonMarket() {
	return (
		<div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
			<Skeleton className="mb-6 h-9 w-48 rounded" />
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{Array.from({ length: 4 }).map((_, index) => (
					<Skeleton key={index} className="h-80 w-full rounded-2xl" />
				))}
			</div>
		</div>
	);
}

function BookingsSkeletonCapsule() {
	return (
		<div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
			<div className="mb-8 flex flex-wrap items-center justify-between gap-4">
				<Skeleton className="h-11 w-56 rounded-full" />
				<Skeleton className="h-12 w-72 rounded-full" />
			</div>
			<div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
				{Array.from({ length: 4 }).map((_, index) => (
					<div key={index}>
						<Skeleton className="aspect-4/5 w-full rounded-t-[999px] rounded-b-[2rem]" />
						<Skeleton className="mt-4 h-5 w-4/5 rounded-full" />
						<Skeleton className="mt-4 h-11 w-full rounded-full" />
					</div>
				))}
			</div>
		</div>
	);
}

function BookingsSkeletonDrawer() {
	return (
		<div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
			<div className="mb-6 flex items-center justify-between">
				<Skeleton className="h-10 w-56 rounded" />
				<Skeleton className="h-10 w-36 rounded-full" />
			</div>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
				{Array.from({ length: 3 }).map((_, index) => (
					<Skeleton key={index} className="h-80 w-full rounded-[2rem]" />
				))}
			</div>
		</div>
	);
}

export default function BookingsSkeleton() {
	return (
		<>
			<div className="in-data-[skin=minimal]:hidden in-data-[skin=ridge]:hidden in-data-[skin=listing]:hidden in-data-[skin=soft]:hidden in-data-[skin=market]:hidden in-data-[skin=drawer]:hidden in-data-[skin=capsule]:hidden">
				<BookingsSkeletonClassic />
			</div>
			<div className="hidden in-data-[skin=minimal]:block in-data-[skin=ridge]:block">
				<BookingsSkeletonMinimal />
			</div>
			<div className="hidden in-data-[skin=listing]:block">
				<BookingsSkeletonListing />
			</div>
			<div className="hidden in-data-[skin=soft]:block">
				<BookingsSkeletonSoft />
			</div>
			<div className="hidden in-data-[skin=market]:block">
				<BookingsSkeletonMarket />
			</div>
			<div className="hidden in-data-[skin=drawer]:block">
				<BookingsSkeletonDrawer />
			</div>
			<div className="hidden in-data-[skin=capsule]:block">
				<BookingsSkeletonCapsule />
			</div>
		</>
	);
}
