'use client';

import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
	type CSSProperties,
} from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { usePreventScroll } from '@react-aria/overlays';
import { ChevronDown, ChevronUp, Loader2, X } from 'lucide-react';
import { parseVideoUrl, type ParsedVideo } from '@event-space/shared';
import {
	GALLERY_VIDEO_SLIDE,
	VideoPlayer,
	VideoThumb,
} from '@/features/events/components/GalleryVideo';
import { useTranslation } from '@/hooks/translation';
import { useModalData, useModalStore } from '@/stores/modalStore/modalStore';
import { ModalType } from '@/stores/modalStore/types';
import { cn } from '@/utils/cn';
import { backdropVariants } from '../Modal.animations';
import { useEscapeKey, useFocusTrap } from '../hooks';

const pad = (value: number) => String(value).padStart(2, '0');

const isRemote = (src: string) => src.startsWith('http');

const FRAME =
	'relative aspect-(--ratio) max-h-[75dvh] w-full lg:aspect-auto lg:h-full lg:max-h-none';

const frameRatio = (ratio: number) => ({ '--ratio': String(ratio) }) as CSSProperties;

function AlbumPhoto({ src, alt }: { src: string; alt: string }) {
	const [ratio, setRatio] = useState<number | null>(null);

	return (
		<div className={FRAME} style={frameRatio(ratio ?? 1.5)}>
			{ratio === null && (
				<Loader2 className="text-primary absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 animate-spin" />
			)}
			<Image
				src={src}
				alt={alt}
				fill
				loading="eager"
				unoptimized={isRemote(src)}
				onLoad={({ currentTarget: image }) =>
					setRatio(image.naturalHeight ? image.naturalWidth / image.naturalHeight : 1.5)
				}
				className={cn(
					'object-contain transition-opacity duration-300',
					ratio === null ? 'opacity-0' : 'opacity-100',
				)}
			/>
		</div>
	);
}

interface AlbumVideoProps {
	video: ParsedVideo;
	title: string;
	isActive: boolean;
	startPlaying: boolean;
}

function AlbumVideo({ video, title, isActive, startPlaying }: AlbumVideoProps) {
	const [wasActive, setWasActive] = useState(isActive);
	const [timesLeft, setTimesLeft] = useState(0);

	if (isActive !== wasActive) {
		setWasActive(isActive);
		if (!isActive) setTimesLeft(timesLeft + 1);
	}

	return (
		<div
			className={cn(FRAME, '[container-type:size] flex items-center justify-center')}
			style={frameRatio(video.isVertical ? 9 / 16 : 16 / 9)}
		>
			<VideoPlayer
				key={timesLeft}
				video={video}
				title={title}
				startPlaying={startPlaying && timesLeft === 0}
				className={cn(
					'rounded-md',
					video.isVertical
						? 'aspect-9/16 w-[min(100cqw,calc(100cqh*9/16))]'
						: 'aspect-video w-[min(100cqw,calc(100cqh*16/9))]',
				)}
			/>
		</div>
	);
}

export default function ImagePreviewListing() {
	const { closeModal } = useModalStore();
	const translate = useTranslation();
	const modalData = useModalData(ModalType.ImagePreview);

	const [album] = useState(modalData);
	const images = useMemo(() => album?.images ?? [], [album]);
	const video = useMemo(() => parseVideoUrl(album?.videoUrl), [album]);
	const initialIndex = album?.initialIndex ?? 0;
	const title = album?.title ?? translate('common.imagePreview');
	const hasMany = images.length > 1;

	const [current, setCurrent] = useState(initialIndex);
	const containerRef = useRef<HTMLDivElement>(null);
	const currentRef = useRef(initialIndex);
	const reelRef = useRef<HTMLDivElement>(null);
	const indexRef = useRef<HTMLElement>(null);
	const isGuidedRef = useRef(true);

	useFocusTrap({ containerRef: containerRef as React.RefObject<HTMLElement> });
	useEscapeKey({ onClose: closeModal });
	usePreventScroll();

	const scrollReel = useCallback((index: number, behavior: ScrollBehavior) => {
		const reel = reelRef.current;
		const slide = reel?.children[index] as HTMLElement | undefined;
		if (!reel || !slide) return;
		const top = slide.offsetTop - (reel.clientHeight - slide.offsetHeight) / 2;
		reel.scrollTo({ top, behavior });
	}, []);

	const goTo = useCallback(
		(index: number) => {
			if (index < 0 || index >= images.length) return;
			const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			isGuidedRef.current = true;
			setCurrent(index);
			scrollReel(index, reduceMotion ? 'instant' : 'smooth');
		},
		[images.length, scrollReel],
	);

	useLayoutEffect(() => {
		scrollReel(initialIndex, 'instant');
	}, [initialIndex, scrollReel]);

	useEffect(() => {
		const reel = reelRef.current;
		if (!reel) return;
		let reelSize = '';
		const observer = new ResizeObserver(() => {
			const size = `${reel.clientWidth}x${reel.clientHeight}`;
			const isReelResized = size !== reelSize;
			reelSize = size;
			if (isReelResized || isGuidedRef.current) scrollReel(currentRef.current, 'instant');
		});
		observer.observe(reel);
		for (const slide of reel.children) observer.observe(slide);
		return () => observer.disconnect();
	}, [scrollReel]);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			const step = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key];
			if (!step) return;
			event.preventDefault();
			goTo(current + step);
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [current, goTo]);

	useEffect(() => {
		currentRef.current = current;
		indexRef.current
			?.querySelector('[aria-current="true"]')
			?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
	}, [current]);

	const onReelScroll = () => {
		const reel = reelRef.current;
		if (!reel || isGuidedRef.current) return;

		const last = images.length - 1;
		if (reel.scrollTop <= 1) return setCurrent(0);
		if (reel.scrollTop >= reel.scrollHeight - reel.clientHeight - 1) return setCurrent(last);

		const middle = reel.scrollTop + reel.clientHeight / 2;
		const slides = [...reel.children] as HTMLElement[];
		const below = slides.findIndex((slide) => slide.offsetTop + slide.offsetHeight > middle);
		setCurrent(below === -1 ? last : below);
	};

	const takeOver = () => {
		isGuidedRef.current = false;
	};

	if (images.length === 0) return null;

	return (
		<motion.div
			ref={containerRef}
			role="dialog"
			aria-modal="true"
			aria-label={translate('common.imagePreview')}
			variants={backdropVariants}
			initial="hidden"
			animate="visible"
			exit="exit"
			className="fixed inset-0 z-50 flex h-dvh flex-col bg-gray-100 dark:bg-neutral-950"
		>
			<div className="flex h-14 shrink-0 items-stretch bg-(--brand-bar) text-white">
				<p className="min-w-0 flex-1 self-center truncate px-4 text-sm font-semibold sm:px-6 sm:text-base">
					{title}
				</p>
				{hasMany && (
					<p className="flex items-center border-l border-white/25 px-4 text-sm tabular-nums lg:hidden">
						{current + 1} / {images.length}
					</p>
				)}
				<button
					type="button"
					onClick={closeModal}
					aria-label={translate('common.close')}
					className="flex w-14 shrink-0 cursor-pointer items-center justify-center border-l border-white/25 transition-colors hover:bg-white/15"
				>
					<X className="size-5" />
				</button>
			</div>

			<div className="flex min-h-0 flex-1 flex-col lg:flex-row">
				<div className="relative min-h-0 min-w-0 flex-1">
					<div
						ref={reelRef}
						tabIndex={-1}
						onScroll={onReelScroll}
						onWheel={takeOver}
						onTouchStart={takeOver}
						onPointerDown={takeOver}
						onKeyDown={takeOver}
						className="relative size-full space-y-5 overflow-y-auto overscroll-contain p-3 outline-none sm:p-6 lg:snap-y lg:snap-mandatory lg:[scrollbar-width:none] lg:space-y-0 lg:p-0 lg:[&::-webkit-scrollbar]:hidden"
					>
						{images.map((src, index) => {
							const label = translate('common.photoNumber', { number: index + 1 });
							return (
								<div key={`${src}-${index}`} className="lg:h-full lg:snap-center lg:snap-always lg:p-6">
									{hasMany && (
										<p className="text-primary mb-2 flex items-center gap-3 text-sm font-bold tabular-nums after:h-px after:flex-1 after:bg-gray-300 lg:hidden dark:after:bg-neutral-800">
											{pad(index + 1)}
										</p>
									)}
									{src !== GALLERY_VIDEO_SLIDE ? (
										<AlbumPhoto src={src} alt={label} />
									) : (
										video && (
											<AlbumVideo
												video={video}
												title={translate('common.video')}
												isActive={index === current}
												startPlaying={Boolean(album?.autoplayVideo) && index === initialIndex}
											/>
										)
									)}
								</div>
							);
						})}
					</div>

					{hasMany && (
						<div className="absolute right-6 bottom-6 hidden flex-col overflow-hidden rounded-md bg-(--brand-bar) text-white lg:flex">
							<button
								type="button"
								onClick={() => goTo(current - 1)}
								aria-disabled={current === 0}
								aria-label={translate('common.previousImage')}
								className="flex size-12 cursor-pointer items-center justify-center transition-colors hover:bg-white/15 aria-disabled:cursor-default aria-disabled:opacity-40"
							>
								<ChevronUp className="size-5" />
							</button>
							<span className="border-y border-white/25 py-2 text-center text-xs leading-tight font-semibold tabular-nums">
								{pad(current + 1)}
								<span className="block font-normal text-white/70">{pad(images.length)}</span>
							</span>
							<button
								type="button"
								onClick={() => goTo(current + 1)}
								aria-disabled={current === images.length - 1}
								aria-label={translate('common.nextImage')}
								className="flex size-12 cursor-pointer items-center justify-center transition-colors hover:bg-white/15 aria-disabled:cursor-default aria-disabled:opacity-40"
							>
								<ChevronDown className="size-5" />
							</button>
						</div>
					)}
				</div>

				{hasMany && (
					<nav
						ref={indexRef}
						aria-label={translate('common.imagePreview')}
						className="flex shrink-0 overflow-x-auto border-t border-gray-300 bg-white pb-[env(safe-area-inset-bottom)] lg:w-60 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:border-t-0 lg:border-l lg:pb-0 dark:border-neutral-800 dark:bg-neutral-900"
					>
						{images.map((src, index) => {
							const isActive = index === current;
							return (
								<button
									key={`${src}-${index}`}
									type="button"
									onClick={() => goTo(index)}
									aria-current={isActive}
									aria-label={
										src === GALLERY_VIDEO_SLIDE
											? translate('common.video')
											: translate('common.photoNumber', { number: index + 1 })
									}
									className={cn(
										'flex shrink-0 cursor-pointer items-center gap-4 border-t-4 px-1.5 py-2 transition-colors lg:border-t-0 lg:border-b lg:border-l-4 lg:border-b-gray-200 lg:px-3 lg:py-3 lg:dark:border-b-neutral-800',
										isActive
											? 'border-t-primary lg:border-l-primary bg-gray-100 dark:bg-neutral-800'
											: 'border-t-transparent hover:bg-gray-50 lg:border-l-transparent dark:hover:bg-neutral-800/60',
									)}
								>
									<span
										className={cn(
											'hidden w-7 text-lg font-bold tabular-nums lg:block',
											isActive ? 'text-primary' : 'text-gray-400 dark:text-neutral-500',
										)}
									>
										{pad(index + 1)}
									</span>
									<span className="relative block h-12 w-18 overflow-hidden rounded-sm bg-gray-200 lg:h-24 lg:w-auto lg:flex-1 dark:bg-neutral-800">
										{src === GALLERY_VIDEO_SLIDE ? (
											video && <VideoThumb video={video} />
										) : (
											<Image src={src} alt="" fill unoptimized={isRemote(src)} className="object-cover" />
										)}
									</span>
								</button>
							);
						})}
					</nav>
				)}
			</div>
		</motion.div>
	);
}
