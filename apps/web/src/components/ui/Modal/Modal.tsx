'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { usePreventScroll } from '@react-aria/overlays';
import type { ModalPosition, ModalProps, ModalSize } from './Modal.types';
import { modalVariants, backdropVariants } from './Modal.animations';
import { useFocusTrap, useEscapeKey } from './hooks';
import { useClickOutside } from '@/hooks/clickOutside';

/**
 * Universal Modal component with backdrop and animations.
 *
 * Features:
 * - Focus trap (Tab cycles inside modal)
 * - ESC key to close
 * - Prevents body scroll
 * - ARIA attributes for accessibility
 * - Click outside to close (backdrop + document level)
 * - Configurable size and position
 *
 * Usage:
 * ```tsx
 * <Modal>
 *   <YourContent />
 * </Modal>
 * ```
 */
export default function Modal({
	onClose,
	children,
	size = 'md',
	position = 'center',
	disableEscapeClose = false,
	disableBackdropClose = false,
	contentClassName = '',
	backdropClassName = '',
	ariaLabel,
	preventScroll = true,
}: ModalProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	// Accessibility hooks
	useFocusTrap({ containerRef: containerRef as React.RefObject<HTMLElement> });
	useEscapeKey({ onClose, disabled: disableEscapeClose });
	usePreventScroll({ isDisabled: !preventScroll });

	// Close on click outside modal (document level)
	useClickOutside({
		ref: containerRef,
		onClickOutside: onClose,
		enabled: !disableBackdropClose,
		ignoreRefs: [],
	});

	// Handle backdrop click (direct)
	const handleBackdropClick = () => {
		if (!disableBackdropClose) {
			onClose();
		}
	};

	return (
		<>
			{/* Backdrop with fade animation */}
			<motion.div
				variants={backdropVariants}
				initial="hidden"
				animate="visible"
				exit="exit"
				className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-sm dark:bg-black/70 overflow-hidden in-data-[skin=minimal]:bg-black/40 in-data-[skin=ridge]:bg-black/45 in-data-[skin=listing]:bg-black/40 in-data-[skin=minimal]:backdrop-blur-none in-data-[skin=ridge]:backdrop-blur-none in-data-[skin=listing]:backdrop-blur-none in-data-[skin=market]:bg-black/40 in-data-[skin=market]:backdrop-blur-none in-data-[skin=drawer]:bg-black/55 in-data-[skin=capsule]:bg-primary/35 ${backdropClassName}`}
				onClick={handleBackdropClick}
				aria-hidden="true"
			/>

			{/* Modal content with zoom animation */}
			<div
				className={`fixed inset-0 z-50 flex ${getPositionClass(position)} pointer-events-none p-3 sm:p-4`}
			>
				<motion.div
					ref={containerRef}
					variants={modalVariants}
					initial="hidden"
					animate="visible"
					exit="exit"
					className={`w-full ${getSizeClass(size)} ${contentClassName} pointer-events-auto max-h-[90dvh] overflow-y-auto rounded-2xl in-data-[skin=soft]:rounded-[2rem] in-data-[skin=soft]:sm:rounded-[2rem] in-data-[skin=soft]:bg-gray-50 bg-white shadow-2xl sm:rounded-3xl dark:bg-gray-900 dark:text-white dark:shadow-black/50 in-data-[skin=minimal]:rounded-2xl in-data-[skin=ridge]:rounded-[30px] in-data-[skin=listing]:rounded-md in-data-[skin=minimal]:sm:rounded-2xl in-data-[skin=ridge]:sm:rounded-[30px] in-data-[skin=listing]:sm:rounded-md in-data-[skin=listing]:border-t-4 in-data-[skin=listing]:border-t-primary in-data-[skin=minimal]:shadow-xl in-data-[skin=ridge]:shadow-xl in-data-[skin=listing]:shadow-xl in-data-[skin=minimal]:dark:bg-neutral-900 in-data-[skin=listing]:dark:bg-neutral-900 in-data-[skin=market]:rounded-2xl in-data-[skin=market]:sm:rounded-2xl in-data-[skin=market]:shadow-xl in-data-[skin=market]:dark:bg-neutral-900 in-data-[skin=drawer]:rounded-[2rem] in-data-[skin=drawer]:sm:rounded-[2rem] in-data-[skin=drawer]:dark:bg-neutral-900 in-data-[skin=capsule]:rounded-[2.5rem] in-data-[skin=capsule]:sm:rounded-[2.5rem] in-data-[skin=capsule]:shadow-xl in-data-[skin=capsule]:ring-1 in-data-[skin=capsule]:ring-(--capsule-line)`}
					role="dialog"
					aria-modal="true"
					aria-labelledby="modal-title"
				>
					{/* Title for screen readers */}
					<h2 id="modal-title" className="sr-only">
						{ariaLabel}
					</h2>
					{children}
				</motion.div>
			</div>
		</>
	);
}

/**
 * Get Tailwind class for modal size.
 */
function getSizeClass(size: ModalSize): string {
	const sizeMap: Record<ModalSize, string> = {
		sm: 'max-w-[90vw] sm:max-w-sm', // 90% mobile, 384px desktop
		md: 'max-w-[90vw] sm:max-w-md', // 448px
		lg: 'max-w-[92vw] sm:max-w-lg', // 512px
		xl: 'max-w-[92vw] sm:max-w-xl', // 576px
		'4xl': 'max-w-[94vw] sm:max-w-4xl', // 896px
		full: 'max-w-[95vw]', // 95% viewport width
	};
	return sizeMap[size];
}

/**
 * Get Tailwind class for modal position.
 */
function getPositionClass(position: ModalPosition): string {
	const positionMap: Record<ModalPosition, string> = {
		center: 'items-center justify-center',
		top: 'items-start justify-center pt-10',
		bottom: 'items-end justify-center pb-10',
		left: 'items-start justify-start pl-10',
		right: 'items-end justify-end pr-10',
	};
	return positionMap[position];
}
