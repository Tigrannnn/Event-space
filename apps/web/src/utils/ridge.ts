import type { CSSProperties } from 'react';

interface Tone {
	sky: string;
	sun: string;
	x: string;
	y: string;
	mx: string;
	my: string;
}

const DEFAULT_TONE: Tone = {
	sky: '#cfe2f3',
	sun: '#ffffff',
	x: '63%',
	y: '13%',
	mx: '54%',
	my: '30%',
};

const TONES: Tone[] = [
	{ sky: '#d2dd8a', sun: '#f4a94a', x: '57%', y: '32%', mx: '40%', my: '50%' },
	{ sky: '#a4d8de', sun: '#fbf0b4', x: '49%', y: '9%', mx: '20%', my: '36%' },
	{ sky: '#fcc97f', sun: '#ee7650', x: '79%', y: '30%', mx: '70%', my: '44%' },
	{ sky: '#f3bfc3', sun: '#fff1c9', x: '54%', y: '20%', mx: '30%', my: '42%' },
	{ sky: '#cbc4ec', sun: '#f7d77a', x: '70%', y: '8%', mx: '60%', my: '34%' },
	{ sky: '#e8d2ad', sun: '#e2805a', x: '46%', y: '26%', mx: '18%', my: '46%' },
];

const safe = (slug: string) => slug.toLowerCase().replace(/[^\p{L}\p{N}_-]/gu, '-');

const NAMES = ['sky', 'sun', 'x', 'y', 'mx', 'my'] as const;

const SHORT = { sky: '--c', sun: '--s', x: '--x', y: '--y', mx: '--mx', my: '--my' } as const;

export function ridgeToneCss(categories: { slug: string; createdAt?: string | Date }[]): string {
	const ordered = [...categories].sort(
		(a, b) => new Date(a.createdAt ?? 0).getTime() - new Date(b.createdAt ?? 0).getTime(),
	);
	const lines = ordered.map(({ slug }, index) => {
		const tone = TONES[index % TONES.length];

		return NAMES.map((name) => `--${name}-${safe(slug)}: ${tone[name]};`).join(' ');
	});

	return lines.length > 0 ? ` :root { ${lines.join(' ')} }` : '';
}

export function ridgeTone(slug?: string | null): CSSProperties {
	return Object.fromEntries(
		NAMES.map((name) => [
			SHORT[name],
			slug ? `var(--${name}-${safe(slug)}, ${DEFAULT_TONE[name]})` : DEFAULT_TONE[name],
		]),
	) as CSSProperties;
}
