'use client';

import { RidgePanel } from '@/components/shared/Ridge';
import { History, Mail, Target, type LucideIcon } from 'lucide-react';
import ContactIcons from '@/components/layout/Header/ContactIcons';
import { useTranslation } from '@/hooks/translation';
import { useBrand, useSkin } from '@/providers/BrandProvider';

export default function AboutPageContent() {
	const translate = useTranslation();
	const brand = useBrand();
	const skin = useSkin();
	const about = brand.about[translate.locale];

	const sections: { key: string; title: string; body: string; Icon: LucideIcon }[] = [
		{ key: 'mission', title: translate('about.missionTitle'), body: about.missionBody, Icon: Target },
		{ key: 'story', title: translate('about.storyTitle'), body: about.storyBody, Icon: History },
		{ key: 'contact', title: translate('about.contactTitle'), body: about.contactBody, Icon: Mail },
	];

	if (skin === 'ridge') {
		return (
			<div className="mx-auto w-full max-w-[calc(1280px+4rem)] px-4 pt-1 pb-14 sm:px-6 lg:px-8">
				<RidgePanel>
					<h1 className="max-w-[9ch] text-[clamp(40px,6vw,82px)] leading-none font-medium tracking-tight text-gray-900">
						{brand.name}
					</h1>
				</RidgePanel>
				<p className="mt-8 max-w-[34ch] text-[clamp(24px,3vw,36px)] leading-tight font-medium tracking-tight text-balance text-gray-900">
					{about.tagline}
				</p>
				<div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-3">
					{sections.map(({ key, title, body }) => (
						<section key={key}>
							<h2 className="text-[25px] leading-tight font-medium tracking-tight text-gray-900">
								{title}
							</h2>
							<p className="mt-3 text-lg leading-relaxed text-gray-600">{body}</p>
							{key === 'contact' && <ContactIcons className="mt-5" />}
						</section>
					))}
				</div>
			</div>
		);
	}

	if (skin === 'minimal') {
		return (
			<div className="min-h-full px-4 py-10 sm:py-16">
				<div className="mx-auto max-w-2xl">
					<h1 className="text-4xl leading-tight font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
						{brand.name}
					</h1>
					<p className="mt-4 text-xl text-gray-600 dark:text-gray-400">{about.tagline}</p>

					<div className="mt-12 divide-y divide-gray-200 border-t border-gray-200 dark:divide-neutral-800 dark:border-neutral-800">
						{sections.map(({ key, title, body }) => (
							<section key={key} className="py-8">
								<h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
								<p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">{body}</p>
								{key === 'contact' && <ContactIcons className="mt-4 -ml-2.5" />}
							</section>
						))}
					</div>
				</div>
			</div>
		);
	}

	if (skin === 'soft') {
		const [mission, story, contact] = sections;

		return (
			<div className="min-h-full px-4 py-8 sm:py-12">
				<div className="mx-auto max-w-4xl">
					<div className="relative overflow-hidden rounded-[2rem] bg-white p-8 text-center shadow-md sm:p-14 dark:bg-gray-800">
						<div
							aria-hidden
							className="bg-primary/10 pointer-events-none absolute -top-20 -left-16 size-60 rounded-full"
						/>
						<div
							aria-hidden
							className="bg-accent/10 pointer-events-none absolute -right-12 -bottom-16 size-52 rounded-full"
						/>
						<h1 className="text-primary relative text-4xl font-bold sm:text-6xl">{brand.name}</h1>
						<p className="bg-accent/10 text-accent relative mx-auto mt-5 inline-block rounded-full px-5 py-2 text-sm font-bold sm:text-base">
							{about.tagline}
						</p>
					</div>

					<div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
						{[mission, story].map(({ key, title, body, Icon }) => (
							<section
								key={key}
								className="rounded-3xl border border-gray-200/70 bg-white p-6 shadow-sm sm:p-8 dark:border-gray-700 dark:bg-gray-800"
							>
								<span className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-full">
									<Icon className="size-6" strokeWidth={1.75} />
								</span>
								<h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
								<p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-300">{body}</p>
							</section>
						))}
					</div>

					<section className="mt-6 rounded-3xl border-2 border-dashed border-gray-300 bg-white p-6 text-center sm:p-8 dark:border-gray-600 dark:bg-gray-800">
						<h2 className="text-2xl font-bold text-gray-900 dark:text-white">{contact.title}</h2>
						<p className="mx-auto mt-2 max-w-xl text-gray-600 dark:text-gray-300">{contact.body}</p>
						<ContactIcons className="mt-4 justify-center gap-2" />
					</section>
				</div>
			</div>
		);
	}

	if (skin === 'drawer') {
		return (
			<div className="mx-auto min-h-full w-full max-w-[1400px] px-4 py-4 pb-12 sm:px-6 sm:py-6 lg:px-8">
				<div className="bg-primary rounded-[2rem] px-6 py-12 text-white sm:rounded-[2.5rem] sm:px-12 sm:py-20">
					<h1 className="text-5xl leading-none font-black tracking-tight sm:text-8xl">{brand.name}</h1>
					<p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-2xl">{about.tagline}</p>
				</div>

				<div className="mt-8 divide-y divide-gray-200 border-t border-gray-200 sm:mt-12 dark:divide-neutral-800 dark:border-neutral-800">
					{sections.map(({ key, title, body }, index) => (
						<section key={key} className="grid gap-3 py-8 sm:grid-cols-[8rem_1fr_2fr] sm:gap-8 sm:py-10">
							<span className="text-primary text-4xl font-black tabular-nums sm:text-5xl">
								{String(index + 1).padStart(2, '0')}
							</span>
							<h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">{title}</h2>
							<div>
								<p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">{body}</p>
								{key === 'contact' && <ContactIcons className="mt-5" />}
							</div>
						</section>
					))}
				</div>
			</div>
		);
	}

	if (skin === 'capsule') {
		// The name large on the left and three deep-coloured arches on the right, as on the home
		// banner; the sections below stand as three white arches of their own.
		return (
			<div className="mx-auto min-h-full w-full max-w-[1400px] px-4 py-8 pb-14 sm:px-6 sm:py-12 lg:px-8">
				<div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
					<div>
						<p className="capsule-star text-primary/60 text-sm font-bold">{translate('header.aboutUs')}</p>
						<h1 className="text-primary mt-3 text-4xl leading-[1.05] font-black tracking-tight sm:text-6xl">
							{brand.name}
						</h1>
						<p className="mt-5 max-w-xl text-lg font-medium text-gray-600">{about.tagline}</p>
					</div>
					<div className="hidden items-end justify-center gap-4 sm:flex" aria-hidden>
						{['h-64', 'h-52', 'h-64'].map((height, index) => (
							<span key={index} className={`capsule-pattern w-28 rounded-full ${height}`} />
						))}
					</div>
				</div>

				<div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
					{sections.map(({ key, title, body, Icon }) => (
						<section
							key={key}
							className="flex flex-col items-center rounded-t-[999px] rounded-b-[2.5rem] bg-(--capsule-wash) px-7 pt-14 pb-9 text-center"
						>
							<span className="capsule-pattern flex size-16 items-center justify-center rounded-full text-white">
								<Icon className="size-7" strokeWidth={1.75} />
							</span>
							<h2 className="text-primary mt-6 text-xl font-extrabold">{title}</h2>
							<p className="mt-3 font-medium text-gray-600">{body}</p>
							{key === 'contact' && <ContactIcons className="mt-5" />}
						</section>
					))}
				</div>
			</div>
		);
	}

	if (skin === 'market') {
		return (
			<div className="mx-auto min-h-full w-full max-w-[1400px] px-4 py-4 pb-10 sm:px-6 sm:py-6 lg:px-8">
				<div className="bg-primary/10 rounded-3xl px-6 py-10 sm:px-10 sm:py-14">
					<h1 className="text-primary text-3xl font-black sm:text-5xl">{brand.name}</h1>
					<p className="mt-3 max-w-2xl text-lg text-gray-700 dark:text-gray-300">{about.tagline}</p>
				</div>

				<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
					{sections.map(({ key, title, body, Icon }) => (
						<section
							key={key}
							className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900"
						>
							<span className="bg-primary flex size-12 items-center justify-center rounded-xl text-white">
								<Icon className="size-6" strokeWidth={1.75} />
							</span>
							<h2 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">{title}</h2>
							<p className="mt-2 text-gray-600 dark:text-gray-300">{body}</p>
							{key === 'contact' && <ContactIcons className="mt-4 gap-1.5" />}
						</section>
					))}
				</div>
			</div>
		);
	}

	if (skin === 'listing') {
		return (
			<div className="min-h-full pb-10">
				<div className="bg-primary text-white">
					<div className="mx-auto max-w-[1336px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
						<h1 className="text-3xl font-bold sm:text-4xl">{brand.name}</h1>
						<p className="mt-2 max-w-2xl text-lg text-white/85">{about.tagline}</p>
					</div>
				</div>

				<div className="mx-auto grid max-w-[1336px] grid-cols-1 gap-4 px-4 py-6 sm:px-6 md:grid-cols-3 lg:px-8">
					{sections.map(({ key, title, body, Icon }) => (
						<section
							key={key}
							className="rounded-lg border border-gray-200 bg-white p-5 sm:p-6 dark:border-neutral-800 dark:bg-neutral-900"
						>
							<span className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-md">
								<Icon className="size-6" strokeWidth={1.75} />
							</span>
							<h2 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">{title}</h2>
							<p className="mt-2 text-gray-600 dark:text-gray-300">{body}</p>
							{key === 'contact' && <ContactIcons className="mt-4 gap-1.5" />}
						</section>
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-full px-4 py-8">
			<div className="mx-auto max-w-3xl">
				<h1 className="text-3xl font-bold text-gray-900 dark:text-white">{brand.name}</h1>
				<p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{about.tagline}</p>

				<div className="mt-10 flex flex-col gap-8">
					{sections.map(({ key, title, body }) => (
						<section key={key}>
							<h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
							<p className="mt-2 text-gray-600 dark:text-gray-300">{body}</p>
						</section>
					))}
				</div>
			</div>
		</div>
	);
}
