import { Locale } from '../schemas/locale.schema';

export const siteConfig = {
	name: 'Event Space',
	description: 'Premium platform for local events and unique adventures',
	ogImage: '/favicon.ico',
};

export interface BrandContact {
	instagram?: string;
	phone?: string;
	extraPhones?: string[];
	email?: string;
	extraEmails?: string[];
	location?: { address: string; mapsUrl: string };
}

export interface BrandAboutContent {
	tagline: string;
	missionBody: string;
	storyBody: string;
	contactBody: string;
}

/**
 * How a site looks beyond its colours: layout of the header, the tour cards and the catalogue.
 * Two companies that sell side by side should not read as one site in two paints.
 */
export type BrandSkin = 'classic' | 'minimal' | 'listing' | 'soft' | 'market' | 'drawer' | 'capsule' | 'ridge';

export const DEFAULT_BRAND_SKIN: BrandSkin = 'classic';

export type BrandModule = 'promoCodes' | 'dateDiscounts';

export function isBrandModuleEnabled(brand: Brand, module: BrandModule): boolean {
	return !brand.disabledModules?.includes(module);
}

export interface BrandScenery {
	mark?: string;
	peak: string;
	cut?: string;
}

export interface Brand {
	name: string;
	skin?: BrandSkin;
	/** The wordmark drawn in the header instead of the name, for skins that show one. */
	logo?: string;
	/** The same wordmark in light colours, for dark surfaces such as the capsule footer. */
	logoOnDark?: string;
	markOnDark?: string;
	scenery?: BrandScenery;
	disabledModules?: BrandModule[];
	colorPrimary: string;
	colorPrimaryDark?: string;
	colorAccent: string;
	description: string;
	ogImage: string;
	contact: BrandContact;
	about: Record<Locale, BrandAboutContent>;
}

const defaultAbout: Record<Locale, BrandAboutContent> = {
	ru: {
		tagline: 'Премиальная платформа бронирования мероприятий',
		missionBody: 'Добавьте описание миссии — какую проблему решает Event Space и для кого.',
		storyBody: 'Добавьте историю компании — как всё начиналось и во что выросло.',
		contactBody: 'Остались вопросы? Свяжитесь с нами в любое время.',
	},
	en: {
		tagline: 'Premium Experience-Booking Platform',
		missionBody: 'Add your mission statement here — what problem Event Space solves and for whom.',
		storyBody: 'Add your story here — how the company started and what it has grown into.',
		contactBody: 'Have questions? Reach out to us anytime.',
	},
	hy: {
		tagline: 'Պրեմիում փորձառության ամրագրման հարթակ',
		missionBody: 'Ավելացրեք ձեր առաքելության նկարագրությունը՝ ինչ խնդիր է լուծում Event Space-ը և ում համար։',
		storyBody: 'Ավելացրեք ձեր պատմությունը՝ ինչպես է սկսվել ընկերությունը և ինչի է վերածվել այժմ։',
		contactBody: 'Հարցեր ունե՞ք: Կապվեք մեզ հետ ցանկացած ժամանակ։',
	},
};

const defaultBrand: Brand = {
	name: siteConfig.name,
	colorPrimary: '#1a7000',
	colorAccent: '#008391',
	description: siteConfig.description,
	ogImage: siteConfig.ogImage,
	contact: {
		instagram: 'https://instagram.com/eventspace',
		phone: '+374 99 123 456',
		email: 'info@eventspace.am',
		location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
	},
	about: defaultAbout,
};

/**
 * Filler "About" copy for demo subdomains — swap for the client's real mission
 * and story before a pitch or launch, same as colors/contact below.
 */
const placeholderAbout = (name: string): Record<Locale, BrandAboutContent> => ({
	ru: {
		tagline: `Бронирование туров и мероприятий от ${name}`,
		missionBody: `TODO: описание миссии ${name} — какую проблему решает и для кого.`,
		storyBody: `TODO: история компании ${name}.`,
		contactBody: 'Остались вопросы? Свяжитесь с нами в любое время.',
	},
	en: {
		tagline: `Tour and event booking by ${name}`,
		missionBody: `TODO: ${name}'s mission statement — what problem it solves and for whom.`,
		storyBody: `TODO: ${name}'s story — how it started and what it has grown into.`,
		contactBody: 'Have questions? Reach out to us anytime.',
	},
	hy: {
		tagline: `Տուրերի և միջոցառումների ամրագրում ${name}-ից`,
		missionBody: `TODO: ${name}-ի առաքելության նկարագրությունը։`,
		storyBody: `TODO: ${name}-ի պատմությունը։`,
		contactBody: 'Հարցեր ունե՞ք: Կապվեք մեզ հետ ցանկացած ժամանակ։',
	},
});

/**
 * Hostname -> brand. Add one entry per demo subdomain, no rebuild needed —
 * colors/name/contact/about are resolved per-request from the Host header.
 * TODO: replace placeholder colors/ogImage/contact/about with each company's real ones.
 */
const brands: Record<string, Brand> = {
	'mygarni.event-space.space': {
		name: 'MyGarni',
		colorPrimary: '#c2410c',
		colorAccent: '#0f766e',
		description: siteConfig.description,
		ogImage: '/brands/mygarni-logo.png',
		contact: {
			instagram: 'https://instagram.com/mygarni',
			phone: '+374 99 000 000',
			email: 'info@mygarni.am',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: placeholderAbout('MyGarni'),
	},
	'meetdilijan.event-space.space': {
		name: 'Meet Dilijan',
		colorPrimary: '#9c6b45',
		colorAccent: '#3f8f4f',
		description: siteConfig.description,
		ogImage: '/brands/meetdilijan-logo.png',
		skin: 'drawer',
		contact: {
			instagram: 'https://instagram.com/meetdilijan',
			phone: '+374 99 000 000',
			email: 'info@meetdilijan.am',
			location: { address: 'Dilijan, Armenia', mapsUrl: 'https://maps.google.com/?q=Dilijan+Armenia' },
		},
		about: placeholderAbout('Meet Dilijan'),
	},
	'onewaytour.event-space.space': {
		name: 'Oneway Tour',
		colorPrimary: '#1d4ed8',
		colorAccent: '#ea580c',
		description: siteConfig.description,
		ogImage: '/brands/onewaytour-logo.png',
		contact: {
			instagram: 'https://instagram.com/onewaytour',
			phone: '+374 99 000 000',
			email: 'info@onewaytour.am',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: placeholderAbout('Oneway Tour'),
	},
	'onedaytour.event-space.space': {
		name: 'One Day Tour',
		skin: 'soft',
		colorPrimary: '#2d68a6',
		colorAccent: '#cc8100',
		description: siteConfig.description,
		ogImage: '/brands/onedaytour-logo.png',
		contact: {
			instagram: 'https://instagram.com/one_day_tour_armenia',
			phone: '+374 91 967636',
			email: 'info@onedaytour.am',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: {
			ru: {
				...placeholderAbout('One Day Tour').ru,
				tagline: 'Discover Armenia',
			},
			en: {
				...placeholderAbout('One Day Tour').en,
				tagline: 'Discover Armenia',
			},
			hy: {
				...placeholderAbout('One Day Tour').hy,
				tagline: 'Discover Armenia',
			},
		},
	},
	'110places.event-space.space': {
		name: '110 Places',
		colorPrimary: '#0c6323',
		colorAccent: '#a28700',
		description: siteConfig.description,
		ogImage: '/brands/110places-logo.png',
		contact: {
			instagram: 'https://www.instagram.com/110_places/',
			phone: '+374 41 200110',
			email: 'info@110places.am',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: placeholderAbout('110 Places'),
	},
	// Real prospect (not a placeholder): @1000_1travel_ on Instagram.
	// Logo, phone and address are theirs; no email given, so none is shown.
	// Subdomain is "1001" — how "1000+1" reads aloud, easy to dictate. Their handle's "_"
	// can't be used: underscores aren't valid in hostnames and HTTPS certificates won't cover them.
	// Primary is their orange darkened (#EC8232 → #CD6313) so white button text stays legible.
	'1001travel.event-space.space': {
		name: '1000+1 Travel',
		skin: 'listing',
		colorPrimary: '#CD6313',
		colorAccent: '#4C9FD7',
		description: siteConfig.description,
		ogImage: '/brands/1001travel-logo.png',
		contact: {
			instagram: 'https://www.instagram.com/1000_1travel_/',
			email: '1000.1travel@gmail.com',
			phone: '+374 91 772211',
			location: {
				address: 'Ք. Երևան, Պռոշյան 2/1',
				mapsUrl: 'https://maps.google.com/?q=Proshyan+2%2F1,+Yerevan,+Armenia',
			},
		},
		about: placeholderAbout('1000+1 Travel'),
	},
	// Real prospect (not a placeholder): @yerivar_tours on Instagram.
	// They gave one colour, #22544E, too dark and too muted to carry a site — the primary is
	// that teal brightened. The accent shifts the hue towards blue at the same brightness
	// rather than simply going lighter, so the pair reads as two colours.
	'yerivar.event-space.space': {
		name: 'Yerivar',
		skin: 'classic',
		disabledModules: ['promoCodes', 'dateDiscounts'],
		colorPrimary: '#1E8F82',
		colorAccent: '#227CA0',
		description: siteConfig.description,
		ogImage: '/brands/yerivar-logo.png',
		contact: {
			instagram: 'https://www.instagram.com/yerivar_tours/',
			email: 'info@yerivar.am',
			phone: '+374 91 032743',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: placeholderAbout('Yerivar'),
	},
	'ampar.event-space.space': {
		name: 'Ampar',
		skin: 'listing',
		colorPrimary: '#6055BE',
		colorAccent: '#BD4A4B',
		description: siteConfig.description,
		ogImage: '/brands/ampar-logo.png',
		contact: {
			instagram: 'https://www.instagram.com/ampar_travel',
			phone: '+374 94 358075',
			email: 'info@ampartravel.am',
			location: {
				address: 'ք. Երևան, Տիգրան Մեծ 40',
				mapsUrl: 'https://maps.google.com/?q=Tigran+Mets+40,+Yerevan,+Armenia',
			},
		},
		about: placeholderAbout('Ampar'),
	},
	'dilitour.event-space.space': {
		name: 'Dili Tour',
		colorPrimary: '#BE6926',
		colorAccent: '#BE4E26',
		description: siteConfig.description,
		ogImage: '/brands/dilitour-logo.png',
		skin: 'market',
		contact: {
			instagram: 'https://www.instagram.com/dili_tours/',
			phone: '+374 94 016966',
			email: 'info@dilitour.am',
			location: { address: 'Dilijan, Armenia', mapsUrl: 'https://maps.google.com/?q=Dilijan+Armenia' },
		},
		about: placeholderAbout('Dili Tour'),
	},
	'expresstour.event-space.space': {
		name: 'Express Tours',
		colorPrimary: '#85182c',
		colorAccent: '#c2a86b',
		description: siteConfig.description,
		ogImage: '/brands/express-logo.png',
		contact: {
			email: 'info@expresstour.am',
			phone: '+374 93 132525',
			location: {
				address: 'Azatutyan 24/19, Yerevan, Armenia',
				mapsUrl: 'https://maps.google.com/?q=Azatutyan+24%2F19,+Yerevan,+Armenia',
			},
		},
		about: placeholderAbout('Express Tours'),
	},
	'rstour.event-space.space': {
		name: 'RS Tour',
		colorPrimary: '#E6572D',
		colorAccent: '#f78c12',
		description: siteConfig.description,
		ogImage: '/brands/rstour-logo.png',
		skin: 'drawer',
		contact: {
			instagram: 'https://www.instagram.com/rstour_armenia/',
			phone: '+374 96 578656',
			email: 'info@rstour.am',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: placeholderAbout('RS Tour'),
	},
	'buggytour.event-space.space': {
		name: 'Buggy Tour',
		skin: 'minimal',
		colorPrimary: '#089439',
		colorAccent: '#8E8229',
		description: siteConfig.description,
		ogImage: '/brands/buggytour-logo.png',
		contact: {
			instagram: 'https://www.instagram.com/buggytourarmenia/',
			phone: '+374 77 550995',
			email: 'info@buggytour.am',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: placeholderAbout('Buggy Tour'),
	},
	'syuniktour.event-space.space': {
		name: 'Syunik Tour',
		skin: 'minimal',
		colorPrimary: '#238B30',
		colorAccent: '#978211',
		description: siteConfig.description,
		ogImage: '/brands/syuniqtour-logo.png',
		contact: {
			instagram: 'https://www.instagram.com/syunik_tour_armenia/',
			phone: '+374 77 934403',
			email: 'info@syuniktour.am',
			location: { address: 'Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Yerevan+Armenia' },
		},
		about: placeholderAbout('Syunik Tour'),
	},
	'werelk.event-space.space': {
		name: 'Werelk Hiking Club',
		skin: 'market',
		colorPrimary: '#A65A2A',
		colorAccent: '#4F6B3A',
		description: siteConfig.description,
		ogImage: '/brands/werelkhikingclub-logo.jpg',
		contact: {
			instagram: 'https://www.instagram.com/werelk_hiking_club/',
			phone: '+374 94 729814',
			email: 'info@werelk.am',
			location: { address: 'Teghut, Dilijan, Armenia', mapsUrl: 'https://maps.google.com/?q=Teghut,+Dilijan,+Armenia' },
		},
		about: placeholderAbout('Werelk Hiking Club'),
	},
	'lunatour.event-space.space': {
		name: 'Luna Tour',
		skin: 'capsule',
		colorPrimary: '#041D56',
		colorAccent: '#4D6FE3',
		description: siteConfig.description,
		ogImage: '/brands/lunatour-icon.png',
		logo: '/brands/lunatour-logo.svg',
		logoOnDark: '/brands/lunatour-logo-light.svg',
		contact: {
			instagram: 'https://www.instagram.com/luna__tour/',
			phone: '+374 10 600058',
			extraPhones: ['+374 91 546974'],
			email: 'info@lunatour.am',
			extraEmails: ['incoming@lunatour.am'],
			location: { address: 'Paronyan 15/1, Yerevan, Armenia', mapsUrl: 'https://maps.google.com/?q=Paronyan+15/1,+Yerevan,+Armenia' },
		},
		about: placeholderAbout('Luna Tour'),
	},
	'imaginetour.event-space.space': {
		name: 'Imagine Tour',
		skin: 'ridge',
		colorPrimary: '#111111',
		colorAccent: '#2B7F8C',
		description: siteConfig.description,
		ogImage: '/brands/imaginetour-logo.jpg',
		scenery: {
			mark: '/brands/imaginetour-mark.png',
			peak: '/brands/imaginetour-peak.png',
			cut: '/brands/imaginetour-cut.svg',
		},
		contact: {
			instagram: 'https://www.instagram.com/tour_imagine/',
		},
		about: placeholderAbout('Imagine Tour'),
	},
	'trichq.event-space.space': {
		name: 'Trichq Hiking Club',
		skin: 'listing',
		colorPrimary: '#05294D',
		colorPrimaryDark: '#3A79BE',
		colorAccent: '#5A8216',
		description: siteConfig.description,
		ogImage: '/brands/trichq-logo.png',
		markOnDark: '/brands/trichq-mark-light.svg',
		contact: {
			instagram: 'https://www.instagram.com/trichq_hiking_club_/',
			phone: '+374 43 919911',
			email: 'trichqhikingclub@gmail.com',
		},
		about: placeholderAbout('Trichq Hiking Club'),
	},
};

/** The domain the demo subdomains hang off. */
const MAIN_HOST = 'event-space.space';

/**
 * Demo subdomains show prospects what their own site would look like, and every one of them
 * serves the same catalogue as the main domain. Left open to search engines they are a dozen
 * copies of one site under one domain, which is what a search engine treats as a duplicate farm.
 */
export function isDemoHost(host: string | null | undefined): boolean {
	if (!host) return false;

	const hostname = host.split(':')[0].toLowerCase();

	return hostname.endsWith(`.${MAIN_HOST}`) && hostname !== `www.${MAIN_HOST}`;
}

export function getBrandForHost(host: string | null): Brand {
	if (!host) return defaultBrand;

	const hostname = host.split(':')[0].toLowerCase();
	return brands[hostname] ?? defaultBrand;
}
