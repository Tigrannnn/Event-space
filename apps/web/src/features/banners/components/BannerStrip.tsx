'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
	getBannerHref,
	getBannerTranslation,
	optimizeImageUrl,
	type Banner,
} from '@event-space/shared';
import { useTranslation } from '@/hooks/translation';
import { localizePath } from '@/lib/i18n/config';
import { cn } from '@/utils/cn';

export default function BannerStrip({ banners }: { banners: Banner[] }) {
	const translate = useTranslation();
	const locale = translate.locale;
	const box = cn(
		'flex snap-start items-center gap-4 rounded-[24px] bg-gray-100 p-2.5 pr-6 transition-colors',
		banners.length > 1 ? 'w-[86%] shrink-0 sm:w-[26rem]' : 'w-full sm:w-fit sm:max-w-full',
	);

	return (
		<section
			aria-label={translate('common.bannersLabel')}
			className="mx-auto mt-4 flex w-full max-w-[1280px] snap-x [scrollbar-width:none] gap-3 overflow-x-auto"
		>
			{banners.map((banner) => {
				const text = getBannerTranslation(banner, locale);
				const href = getBannerHref(banner);
				const content = (
					<>
						<span className="relative size-20 shrink-0 overflow-hidden rounded-[18px] bg-gray-200">
							<Image
								src={optimizeImageUrl(banner.imageUrl)}
								alt=""
								fill
								sizes="80px"
								className="object-cover"
								unoptimized
							/>
						</span>
						<span className="min-w-0">
							{text.title && (
								<span className="line-clamp-2 block text-lg leading-snug font-medium text-gray-900">
									{text.title}
								</span>
							)}
							{text.subtitle && (
								<span className="mt-0.5 line-clamp-2 block text-base leading-snug text-gray-500">
									{text.subtitle}
								</span>
							)}
						</span>
					</>
				);

				if (!href) {
					return (
						<div key={banner.id} className={box}>
							{content}
						</div>
					);
				}

				return banner.targetType === 'URL' ? (
					<a
						key={banner.id}
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						className={cn(box, 'hover:bg-gray-200')}
					>
						{content}
					</a>
				) : (
					<Link
						key={banner.id}
						href={localizePath(href, locale)}
						className={cn(box, 'hover:bg-gray-200')}
					>
						{content}
					</Link>
				);
			})}
		</section>
	);
}
