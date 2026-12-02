'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Share2, Star } from 'lucide-react';
import {
	averageRating,
	getCategoryTranslation,
	getEventImageUrls,
	getEventTranslation,
	type Event,
} from '@event-space/shared';
import { EventImage, EventImageFallback, useEventById } from '@/features/events';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import { EventReviews, WriteReviewButton } from '@/features/reviews';
import BookingSidebar from '@/features/bookings/components/BookingSidebar';
import {
	GALLERY_VIDEO_SLIDE,
	VideoTile,
	useGallerySlides,
} from '@/features/events/components/GalleryVideo';
import { useFormatDate } from '@/hooks/format';
import { useLabels } from '@/hooks/labels/useLabels';
import { useShare } from '@/hooks/share';
import { useTranslation } from '@/hooks/translation';
import { localizePath } from '@/lib/i18n/config';
import { useBrand } from '@/providers/BrandProvider';
import { useModalStore } from '@/stores/modalStore/modalStore';
import { ModalType } from '@/stores/modalStore/types';
import { cn } from '@/utils/cn';
import { ridgeTone } from '@/utils/ridge';

interface EventPageRidgeProps {
	initialEvent: Event;
}

const MAX_TILES = 4;

export default function EventPageRidge({ initialEvent }: EventPageRidgeProps) {
	const { data } = useEventById(initialEvent.id, { initialData: initialEvent });
	const event = data ?? initialEvent;
	const { scenery } = useBrand();
	const { openModal } = useModalStore();
	const share = useShare();
	const translate = useTranslation();
	const locale = translate.locale;
	const { formatDuration } = useFormatDate();
	const { EVENT_DIFFICULTY_LABELS } = useLabels();
	const [isCoverBroken, setCoverBroken] = useState(false);

	const eventTranslation = getEventTranslation(event, locale);
	const categoryTranslation = getCategoryTranslation(event.category, locale);
	const average = averageRating(event);
	const imageUrls = getEventImageUrls(event.images);
	const { video, slides } = useGallerySlides(event.videoUrl, imageUrls);
	const cover = imageUrls[0];
	const coverIndex = slides.indexOf(cover);
	const tiles = slides
		.map((src, index) => ({ src, index }))
		.filter(({ index }) => index !== coverIndex)
		.slice(0, MAX_TILES);
	const hiddenCount = slides.length - 1 - tiles.length;

	const openPreview = (index: number) =>
		openModal(ModalType.ImagePreview, {
			images: slides,
			videoUrl: event.videoUrl,
			initialIndex: index,
		});

	const facts = [
		formatDuration(event.duration),
		event.difficulty !== 'NONE' ? EVENT_DIFFICULTY_LABELS[event.difficulty] : null,
	].filter(Boolean);

	const heading = 'mb-3.5 text-[27px] leading-tight font-medium tracking-tight text-gray-900';
	const place = (text: string, url?: string | null) =>
		url ? (
			<a
				href={url}
				target="_blank"
				rel="noopener noreferrer"
				className="underline underline-offset-4 hover:text-gray-500"
			>
				{text}
			</a>
		) : (
			text
		);
	const pill = 'inline-block rounded-full bg-(--c) px-4 py-1 font-medium text-gray-900';

	return (
		<div
			className="mx-auto w-full max-w-[calc(1280px+4rem)] px-4 pt-3 pb-14 sm:px-6 lg:px-8"
			style={ridgeTone(event.category?.slug)}
		>
			<div className="flex items-center justify-between gap-4">
				<Link
					href={localizePath('/', locale)}
					className="py-2 text-base text-gray-500 hover:text-gray-900"
				>
					{translate('event.allTours')}
				</Link>
				<div className="flex items-center gap-2">
					<button
						type="button"
						onClick={() => share(eventTranslation.title)}
						aria-label={translate('event.share')}
						className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-gray-900 transition-colors hover:bg-gray-200"
					>
						<Share2 className="size-5" strokeWidth={1.75} />
					</button>
					<FavoriteButton eventId={event.id} variant="plain" />
				</div>
			</div>

			<h1 className="line-clamp-3 [overflow-wrap:anywhere] mt-3 max-w-[20ch] text-[clamp(34px,4.6vw,58px)] leading-[1.1] font-medium tracking-tight text-balance text-gray-900">
				{eventTranslation.title}
			</h1>

			<div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-gray-500">
				{categoryTranslation?.name &&
					(event.category?.slug ? (
						<Link href={localizePath(`/category/${event.category.slug}`, locale)} className={pill}>
							{categoryTranslation.name}
						</Link>
					) : (
						<span className={pill}>{categoryTranslation.name}</span>
					))}
				<span>{facts.join(', ')}</span>
				{average !== null && (
					<span className="flex items-center gap-1.5 text-gray-900">
						<Star className="size-4 fill-current" />
						{average}
						{(event.ratingCount ?? 0) > 0 && <span className="text-gray-500">({event.ratingCount})</span>}
					</span>
				)}
			</div>

			<div className="relative mt-7 aspect-4/3 overflow-hidden rounded-t-[34px] bg-gray-100 sm:aspect-2/1">
				{!cover || isCoverBroken ? (
					<EventImageFallback alt={eventTranslation.title} />
				) : (
					<button
						type="button"
						onClick={() => openPreview(coverIndex)}
						className="block size-full cursor-pointer"
					>
						<EventImage
							src={cover}
							alt={eventTranslation.title}
							onError={() => setCoverBroken(true)}
							className="size-full object-cover"
						/>
					</button>
				)}
				{scenery?.cut && <img src={scenery.cut} alt="" aria-hidden className="ridge-cut" />}
			</div>

			<div className="mt-6 grid grid-cols-1 gap-x-[clamp(32px,6vw,88px)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:grid-rows-[auto_1fr]">
				<div className="min-w-0 space-y-11 text-lg leading-relaxed text-gray-900 lg:col-start-1 lg:row-start-1">
					<section>
						<h2 className={heading}>{translate('event.aboutTour')}</h2>
						<p className="max-w-[60ch] whitespace-pre-line">{eventTranslation.description}</p>
					</section>

					{eventTranslation.whatsIncluded.length > 0 && (
						<section>
							<h2 className={heading}>{translate('event.whatsIncluded')}</h2>
							<ul className="grid gap-2">
								{eventTranslation.whatsIncluded.map((item: string, index: number) => (
									<li key={index} className="flex items-baseline gap-3.5">
										<span aria-hidden className="size-2.5 shrink-0 -translate-y-px rounded-full bg-(--c)" />
										{item}
									</li>
								))}
							</ul>
						</section>
					)}

					<section>
						<h2 className={heading}>{translate('event.meetingLocationLabel')}</h2>
						<p>{place(eventTranslation.meetingLocation, event.meetingLocationUrl)}</p>
					</section>

					<section>
						<h2 className={heading}>{translate('event.location')}</h2>
						<p>{place(eventTranslation.location, event.locationUrl)}</p>
					</section>

					{tiles.length > 0 && (
						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
							{tiles.map(({ src, index }, position) => {
								const isWide = tiles.length % 2 === 1 && position === tiles.length - 1;
								const tile = cn(
									'w-full overflow-hidden rounded-[22px]',
									isWide ? 'aspect-4/3 sm:col-span-2 sm:aspect-2/1' : 'aspect-4/3',
								);

								return src === GALLERY_VIDEO_SLIDE && video ? (
									<VideoTile
										key="video"
										video={video}
										title={eventTranslation.title}
										onOpen={() => openPreview(index)}
										className={tile}
										hover="none"
									/>
								) : (
									<button
										key={`${src}-${index}`}
										type="button"
										onClick={() => openPreview(index)}
										className={cn(tile, 'relative cursor-pointer bg-gray-100')}
									>
										<EventImage
											src={src}
											alt={eventTranslation.title}
											fallback={<EventImageFallback alt={eventTranslation.title} />}
											className="size-full object-cover"
										/>
										{hiddenCount > 0 && position === tiles.length - 1 && (
											<span className="absolute inset-0 flex items-center justify-center bg-black/45 text-3xl font-medium text-white">
												+{hiddenCount}
											</span>
										)}
									</button>
								);
							})}
						</div>
					)}
				</div>

				<div className="order-first lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
					<div className="sticky top-[calc(var(--header-height,6rem)+1rem)]">
						<BookingSidebar event={event} />
					</div>
				</div>

				<div className="min-w-0 space-y-8 lg:col-start-1 lg:row-start-2">
					<EventReviews event={event} />
					<WriteReviewButton eventId={event.id} />
				</div>
			</div>
		</div>
	);
}
