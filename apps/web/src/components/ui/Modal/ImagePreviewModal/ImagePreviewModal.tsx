'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useModalStore, useModalData } from '@/stores/modalStore/modalStore';
import { ModalType } from '@/stores/modalStore/types';
import Modal from '../Modal';
import ImagePreviewListing from './ImagePreviewListing';
import Image from 'next/image';
import { useTranslation } from '@/hooks/translation';
import { useSkin } from '@/providers/BrandProvider';
import { parseVideoUrl } from '@event-space/shared';
import { GALLERY_VIDEO_SLIDE, VideoPlayer } from '@/features/events/components/GalleryVideo';

export default function ImagePreviewModal() {
	const skin = useSkin();

	return skin === 'listing' ? <ImagePreviewListing /> : <ImagePreviewLightbox />;
}

function ImagePreviewLightbox() {
	const { activeModal, closeModal } = useModalStore();
	const translate = useTranslation();
	const modalData = useModalData(ModalType.ImagePreview);

	// Memoised so the preload effect below doesn't re-run on every render.
	const images = useMemo(() => modalData?.images ?? [], [modalData]);
	const initialIndex = modalData?.initialIndex ?? 0;
	const video = useMemo(() => parseVideoUrl(modalData?.videoUrl), [modalData]);

	const [currentIndex, setCurrentIndex] = useState(initialIndex);
	const [loadedSrcs, setLoadedSrcs] = useState<Set<string>>(new Set());

	const markLoaded = useCallback((src: string) => {
		setLoadedSrcs((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));
	}, []);

	/**
	 * Pulls every image of the event into the browser cache as soon as the preview opens.
	 *
	 * An event holds a handful of images at most, and the one being looked at is already cached
	 * from the page behind — so this is about the rest: without it, each press of "next" starts
	 * its own download, and the picture only changes once that download finishes.
	 */
	useEffect(() => {
		const loaders = images
			.filter((src) => src !== GALLERY_VIDEO_SLIDE)
			.map((src) => {
				const loader = new window.Image();
				loader.onload = () => markLoaded(src);
				loader.src = src;
				return loader;
			});

		return () => {
			for (const loader of loaders) {
				loader.onload = null;
			}
		};
	}, [images, markLoaded]);

	const handlePrevious = useCallback(() => {
		setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
	}, [images.length]);

	const handleNext = useCallback(() => {
		setCurrentIndex((prev) => (prev + 1) % images.length);
	}, [images.length]);

	const handleKeyDown = useCallback(
		(e: KeyboardEvent) => {
			if (e.key === 'ArrowLeft') handlePrevious();
			if (e.key === 'ArrowRight') handleNext();
		},
		[handlePrevious, handleNext],
	);

	useEffect(() => {
		if (activeModal === ModalType.ImagePreview) {
			window.addEventListener('keydown', handleKeyDown);
			return () => window.removeEventListener('keydown', handleKeyDown);
		}
	}, [activeModal, handleKeyDown]);

	// Guard against empty images or invalid index to prevent Next.js Image errors
	const currentImage = images[currentIndex];
	const isVideoSlide = currentImage === GALLERY_VIDEO_SLIDE && video !== null;
	const isLoading = Boolean(currentImage) && !isVideoSlide && !loadedSrcs.has(currentImage);

	return (
		<Modal
			onClose={closeModal}
			size="full"
			position="center"
			contentClassName="bg-transparent shadow-none max-h-none overflow-visible"
			backdropClassName="bg-black/95 backdrop-blur-sm"
			ariaLabel={translate('common.imagePreview')}
		>
			{currentImage && (
				<div className="relative flex min-h-[90vh] items-center justify-center">
					{/* Close button */}
					<button
						onClick={closeModal}
						className="absolute top-3 right-3 z-50 cursor-pointer rounded-full bg-black/60 p-2 shadow-lg backdrop-blur-sm transition-colors hover:bg-black/80 sm:top-4 sm:right-4"
						aria-label={translate('common.close')}
					>
						<X className="h-6 w-6 text-white sm:h-7 sm:w-7" />
					</button>

					{/* Navigation - Left */}
					{images.length > 1 && (
						<button
							onClick={(e) => {
								e.stopPropagation();
								handlePrevious();
							}}
							className="absolute top-1/2 left-2 z-50 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2 shadow-lg backdrop-blur-sm transition-colors hover:bg-black/80 sm:left-4 sm:p-3"
							aria-label={translate('common.previousImage')}
						>
							<ChevronLeft className="h-6 w-6 text-white sm:h-7 sm:w-7" />
						</button>
					)}

					{/* Image */}
					<div className="relative h-[95dvh] w-full p-2">
						<div className="relative flex h-full w-full items-center justify-center">
							{isVideoSlide && video ? (
								<div
									className={`relative max-h-full max-w-full ${
										video.isVertical ? 'aspect-9/16 h-full' : 'aspect-video w-full'
									}`}
									onClick={(e) => e.stopPropagation()}
								>
									<VideoPlayer
										key={currentIndex}
										video={video}
										title={translate('common.video')}
										startPlaying={Boolean(modalData?.autoplayVideo) && currentIndex === initialIndex}
										className="size-full rounded-2xl"
									/>
								</div>
							) : (
								<Image
									src={currentImage}
									alt={translate('common.photoNumber', { number: currentIndex + 1 })}
									fill
									// Same URL the page itself loaded: the optimizer would turn it into a
									// different one, which means a second download of a picture already on
									// screen — plus a wait while the server resizes it.
									unoptimized={currentImage.startsWith('http')}
									className={`rounded-2xl object-contain transition-opacity duration-200 ${
										isLoading ? 'opacity-40' : 'opacity-100'
									}`}
									onClick={(e) => e.stopPropagation()}
									onLoad={() => markLoaded(currentImage)}
								/>
							)}
							{/* The <img> keeps painting the previous picture until the next one decodes,
							    so without this the counter changes and nothing else does. */}
							{isLoading && (
								<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
									<Loader2 className="h-10 w-10 animate-spin text-white" />
								</div>
							)}
						</div>
					</div>

					{/* Navigation - Right */}
					{images.length > 1 && (
						<button
							onClick={(e) => {
								e.stopPropagation();
								handleNext();
							}}
							className="absolute top-1/2 right-2 z-50 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2 shadow-lg backdrop-blur-sm transition-colors hover:bg-black/80 sm:right-4 sm:p-3"
							aria-label={translate('common.nextImage')}
						>
							<ChevronRight className="h-6 w-6 text-white sm:h-7 sm:w-7" />
						</button>
					)}

					{/* Counter */}
					{images.length > 1 && (
						<div className="absolute bottom-4 left-1/2 -translate-x-1/2 cursor-default rounded-full bg-black/60 px-5 py-2.5 shadow-lg backdrop-blur-sm transition-colors hover:bg-black/80 sm:bottom-8">
							<span className="text-base font-medium text-white sm:text-sm">
								{currentIndex + 1} / {images.length}
							</span>
						</div>
					)}
				</div>
			)}
		</Modal>
	);
}
