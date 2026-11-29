import { Skeleton, SkeletonCard } from '@/components/ui/Skeleton';

function EventDetailSkeletonClassic() {
	return (
		<div className="min-h-full bg-gray-50 dark:bg-gray-900">
			{/* Hero Skeleton */}
			<section className="relative h-125 w-full">
				<Skeleton className="h-full w-full" />
			</section>

			{/* Content Skeleton */}
			<div className="mx-auto max-w-7xl px-6 py-12">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
					{/* Left Column */}
					<div className="space-y-8 lg:col-span-2">
						{/* Title */}
						<Skeleton className="h-16 rounded-lg" />

						{/* Stats */}
						<div className="flex gap-6">
							<Skeleton className="h-6 w-32 rounded" />
						</div>

						{/* Info Grid */}
						<div className="grid grid-cols-3 gap-4">
							{[1, 2, 3].map((i) => (
								<Skeleton key={i} className="h-24 rounded-2xl" />
							))}
						</div>

						{/* Description */}
						<div className="space-y-4">
							<Skeleton className="h-8 w-48 rounded" />
							<Skeleton className="h-4 w-full rounded" />
							<Skeleton className="h-4 w-full rounded" />
							<Skeleton className="h-4 w-2/3 rounded" />
						</div>
					</div>

					{/* Right Column - Booking Card */}
					<div className="lg:col-span-1">
						<SkeletonCard className="h-96 rounded-3xl p-8 shadow-xl">
							<Skeleton className="mb-6 h-12 w-32" />
							<Skeleton className="mb-2 h-4 w-full" />
							<Skeleton className="mt-8 h-12 w-full" />
						</SkeletonCard>
					</div>
				</div>
			</div>
		</div>
	);
}

function EventDetailSkeletonMinimal() {
	return (
		<div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
			<Skeleton className="mb-4 h-5 w-16 rounded" />
			<Skeleton className="mb-3 h-10 w-2/3 rounded-lg" />
			<Skeleton className="mb-6 h-5 w-1/3 rounded" />
			<Skeleton className="h-64 w-full rounded-2xl sm:h-[30rem]" />
			<div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-16">
				<div className="space-y-4 lg:col-span-2">
					<Skeleton className="h-5 w-56 rounded" />
					<div className="space-y-3 border-t border-gray-200 pt-8 dark:border-neutral-800">
						<Skeleton className="h-6 w-40 rounded" />
						<Skeleton className="h-4 w-full rounded" />
						<Skeleton className="h-4 w-full rounded" />
						<Skeleton className="h-4 w-2/3 rounded" />
					</div>
				</div>
				<div className="space-y-4 rounded-2xl border border-gray-200 p-6 dark:border-neutral-800">
					<Skeleton className="h-8 w-40 rounded" />
					<div className="grid grid-cols-2 gap-2">
						<Skeleton className="h-24 rounded-xl" />
						<Skeleton className="h-24 rounded-xl" />
					</div>
					<Skeleton className="h-12 w-full rounded-full" />
				</div>
			</div>
		</div>
	);
}

function EventDetailSkeletonListing() {
	const box =
		'rounded-lg border border-gray-200 bg-white dark:border-neutral-800 dark:bg-neutral-900';
	const control =
		'flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900';

	return (
		<div className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6 lg:px-8">
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3">
				<div className="flex items-center gap-2">
					<Skeleton className="h-4 w-16 rounded" />
					<Skeleton className="h-4 w-20 rounded" />
				</div>
				<div className="flex items-center gap-2">
					{['w-12', 'w-20'].map((width) => (
						<div key={width} className={control}>
							<Skeleton className="size-4 rounded" />
							<Skeleton className={`my-1 h-3 rounded ${width}`} />
						</div>
					))}
					<div className="flex size-9 items-center justify-center rounded-md border border-gray-300 bg-white dark:border-neutral-700 dark:bg-neutral-900">
						<Skeleton className="size-4 rounded" />
					</div>
				</div>
			</div>
			<div className="mb-4 flex items-start justify-between gap-4">
				<div className="w-full space-y-3">
					<Skeleton className="h-8 w-3/5 rounded sm:h-9" />
					<Skeleton className="h-4 w-2/5 rounded" />
				</div>
				<Skeleton className="h-9 w-11 shrink-0 rounded-md rounded-bl-none" />
			</div>
			<div className="grid h-64 grid-cols-1 gap-1.5 overflow-hidden rounded-lg sm:h-[26rem] sm:grid-cols-4 sm:grid-rows-2">
				<Skeleton className="rounded-none sm:col-span-2 sm:row-span-2" />
				<Skeleton className="hidden rounded-none sm:col-span-2 sm:block" />
				<Skeleton className="hidden rounded-none sm:block" />
				<Skeleton className="hidden rounded-none sm:block" />
			</div>
			<div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
				<div className="space-y-5 lg:col-span-2">
					<div
						className={`${box} grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-neutral-800`}
					>
						{[1, 2, 3].map((i) => (
							<div key={i} className="flex items-center gap-3 p-4">
								<Skeleton className="size-10 shrink-0 rounded-md" />
								<div className="w-full space-y-2">
									<Skeleton className="h-3 w-1/2 rounded" />
									<Skeleton className="h-3.5 w-3/4 rounded" />
								</div>
							</div>
						))}
					</div>
					<div className={`${box} flex gap-6 px-4 py-4`}>
						<Skeleton className="h-4 w-14 rounded" />
						<Skeleton className="h-4 w-24 rounded" />
						<Skeleton className="h-4 w-16 rounded" />
					</div>
					<div className={`${box} space-y-3 p-5 sm:p-6`}>
						<Skeleton className="mb-4 h-6 w-40 rounded" />
						<Skeleton className="h-4 w-full rounded" />
						<Skeleton className="h-4 w-11/12 rounded" />
						<Skeleton className="h-4 w-full rounded" />
						<Skeleton className="h-4 w-2/3 rounded" />
					</div>
				</div>
				<div className="overflow-hidden rounded-lg border border-gray-300 bg-white dark:border-neutral-700 dark:bg-neutral-900">
					<div className="bg-primary/8 border-b border-gray-200 px-5 py-4 dark:border-neutral-800">
						<Skeleton className="h-4 w-28 rounded" />
						<Skeleton className="mt-3 h-8 w-44 rounded" />
					</div>
					<div className="space-y-5 p-5">
						<div>
							<Skeleton className="mb-3 h-4 w-12 rounded" />
							<div className="divide-y divide-gray-200 rounded-md border border-gray-300 dark:divide-neutral-800 dark:border-neutral-700">
								{[1, 2, 3, 4].map((i) => (
									<div key={i} className="flex h-[43px] items-center gap-3 px-3">
										<Skeleton className="size-4 shrink-0 rounded-full" />
										<Skeleton className="h-4 w-32 rounded" />
										<Skeleton className="ml-auto h-4 w-20 rounded" />
									</div>
								))}
							</div>
						</div>
						<div>
							<div className="mb-2 flex justify-between">
								<Skeleton className="h-3.5 w-28 rounded" />
								<Skeleton className="h-3.5 w-24 rounded" />
							</div>
							<Skeleton className="h-1.5 w-full rounded-sm" />
						</div>
						<Skeleton className="h-12 w-full rounded-md" />
					</div>
				</div>
			</div>
		</div>
	);
}

function EventDetailSkeletonMarket() {
	return (
		<div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 py-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:px-8">
			<div className="space-y-4">
				<Skeleton className="h-8 w-2/3 rounded" />
				<Skeleton className="h-4 w-1/3 rounded" />
				<Skeleton className="aspect-4/3 w-full rounded-2xl sm:aspect-16/10" />
				<Skeleton className="h-20 w-full rounded-2xl" />
				<Skeleton className="h-48 w-full rounded-2xl" />
			</div>
			<Skeleton className="h-96 w-full rounded-2xl" />
		</div>
	);
}

function EventDetailSkeletonCapsule() {
	return (
		<div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
			<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
				<div className="space-y-4">
					<Skeleton className="h-5 w-32 rounded-full" />
					<Skeleton className="h-14 w-11/12 rounded-full" />
					<div className="flex flex-wrap gap-2">
						{Array.from({ length: 4 }).map((_, index) => (
							<Skeleton key={index} className="h-10 w-28 rounded-full" />
						))}
					</div>
				</div>
				<div className="grid grid-cols-3 items-end gap-3">
					<Skeleton className="h-72 w-full rounded-full" />
					<Skeleton className="h-60 w-full rounded-full" />
					<Skeleton className="h-72 w-full rounded-full" />
				</div>
			</div>
			<div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_26rem]">
				<Skeleton className="h-80 w-full rounded-[2.5rem]" />
				<Skeleton className="h-[30rem] w-full rounded-[2.5rem]" />
			</div>
		</div>
	);
}

function EventDetailSkeletonDrawer() {
	return (
		<div className="mx-auto max-w-[1400px] px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
			<Skeleton className="aspect-4/5 max-h-[38rem] w-full rounded-[2rem] sm:aspect-21/9 sm:rounded-[2.5rem]" />
			<div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
				<div className="space-y-4">
					<div className="flex gap-3">
						<Skeleton className="h-11 w-40 rounded-full" />
						<Skeleton className="h-11 w-40 rounded-full" />
					</div>
					<Skeleton className="h-8 w-48 rounded" />
					<Skeleton className="h-4 w-full rounded" />
					<Skeleton className="h-4 w-11/12 rounded" />
					<Skeleton className="h-4 w-2/3 rounded" />
				</div>
				<Skeleton className="h-96 w-full rounded-[2rem]" />
			</div>
		</div>
	);
}

function EventDetailSkeletonRidge() {
	return (
		<div className="mx-auto w-full max-w-[calc(1280px+4rem)] px-4 pt-3 pb-14 sm:px-6 lg:px-8">
			<Skeleton className="h-10 w-24 rounded-full" />
			<Skeleton className="mt-4 h-14 w-3/5 rounded-2xl" />
			<Skeleton className="mt-5 h-8 w-64 rounded-full" />
			<Skeleton className="mt-7 aspect-4/3 w-full rounded-t-[34px] rounded-b-none sm:aspect-2/1" />
			<div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-20">
				<div className="space-y-4">
					<Skeleton className="h-8 w-40 rounded-full" />
					<Skeleton className="h-5 w-full rounded-full" />
					<Skeleton className="h-5 w-11/12 rounded-full" />
					<Skeleton className="h-5 w-2/3 rounded-full" />
				</div>
				<Skeleton className="order-first h-96 w-full rounded-[28px] lg:order-none" />
			</div>
		</div>
	);
}

export default function EventDetailSkeleton() {
	return (
		<>
			<div className="in-data-[skin=listing]:hidden in-data-[skin=minimal]:hidden in-data-[skin=ridge]:hidden in-data-[skin=market]:hidden in-data-[skin=drawer]:hidden in-data-[skin=capsule]:hidden">
				<EventDetailSkeletonClassic />
			</div>
			<div className="hidden in-data-[skin=minimal]:block">
				<EventDetailSkeletonMinimal />
			</div>
			<div className="hidden in-data-[skin=ridge]:block">
				<EventDetailSkeletonRidge />
			</div>
			<div className="hidden in-data-[skin=listing]:block">
				<EventDetailSkeletonListing />
			</div>
			<div className="hidden in-data-[skin=market]:block">
				<EventDetailSkeletonMarket />
			</div>
			<div className="hidden in-data-[skin=drawer]:block">
				<EventDetailSkeletonDrawer />
			</div>
			<div className="hidden in-data-[skin=capsule]:block">
				<EventDetailSkeletonCapsule />
			</div>
		</>
	);
}
