import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Jost, Manrope, Montserrat } from 'next/font/google';
import '@fontsource-variable/inter';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/noto-sans-armenian';
import { cookies, headers } from 'next/headers';
import QueryProvider from '@/providers/QueryProvider';
import { BottomNavbar, Footer, HeaderWrapper, MainContent } from '@/components/layout';
import ModalRoot from '@/components/shared/ModalRoot/ModalRoot';
import SourceRefTracker from '@/components/shared/SourceRefTracker/SourceRefTracker';
import { ToastContainer } from '@/components/ui/Toast';
import IconTooltips from '@/components/ui/IconTooltips';
import GoogleProvider from '@/providers/GoogleProvider';
import { BrandProvider } from '@/providers/BrandProvider';
import { AuthHintProvider } from '@/providers/AuthHintProvider';
import { getBrandForHost, isDemoHost } from '@/config/brands';
import { PRIVATE_PAGE_ROBOTS } from '@/lib/seo';
import { isFlatSkin } from '@/utils/skin';
import { ridgeToneCss } from '@/utils/ridge';
import { serverFetch } from '@/lib/server.api';
import { DEFAULT_BRAND_SKIN, EnvKey, type Category } from '@event-space/shared';
import { clientEnv } from '@/config/env';
import { defaultLocale, isLocale, localeOpenGraph } from '@/lib/i18n/config';
import { getRequestSiteUrl } from '@/lib/site-url';
import { translate } from '@/lib/i18n/messages';
import '../globals.css';

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	// Lets the page fill the screen edge to edge, which is what makes
	// env(safe-area-inset-*) report anything but zero — the bottom nav uses it to
	// clear the home indicator.
	viewportFit: 'cover',
};

// Latin/Cyrillic come from Manrope; Armenian glyphs fall through to Noto Sans
// Armenian via the font stack in globals.css (no single family covers all three).
const fontSans = Manrope({
	variable: '--font-sans-latin',
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700', '800'],
	display: 'swap',
});

const fontMontserrat = Montserrat({
	variable: '--font-montserrat',
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700', '800', '900'],
	display: 'swap',
});

const fontJost = Jost({
	variable: '--font-jost',
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700'],
	display: 'swap',
	preload: false,
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

interface LayoutProps {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const currentLocale = isLocale(locale) ? locale : defaultLocale;
	const host = (await headers()).get('host');
	const brand = getBrandForHost(host);

	const title = `${brand.name} | ${translate(currentLocale, 'common.appTitle')}`;
	const description = translate(currentLocale, 'common.appDescription');

	return {
		// The request's own origin, so a company's demo subdomain serves its own logo rather than
		// pointing every preview at the main domain.
		metadataBase: new URL(await getRequestSiteUrl()),
		...(isDemoHost(host) ? { robots: PRIVATE_PAGE_ROBOTS } : {}),
		title,
		description,
		icons: {
			icon: brand.ogImage,
			shortcut: brand.ogImage,
			apple: [{ url: brand.ogImage, sizes: '180x180', type: 'image/png' }],
		},
		openGraph: {
			title,
			description,
			siteName: brand.name,
			// No width/height: these are logos of whatever size the company sent, and declaring a
			// size they don't have makes a messenger lay the preview out for an image that never
			// arrives.
			images: [{ url: brand.ogImage, alt: `${brand.name} Logo` }],
			type: 'website',
			locale: localeOpenGraph[currentLocale as keyof typeof localeOpenGraph] || 'en_US',
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [brand.ogImage],
		},
	};
}

export default async function Layout({ children, params }: LayoutProps) {
	const { locale } = await params;
	const googleClientId = clientEnv[EnvKey.GOOGLE_CLIENT_ID];
	const brand = getBrandForHost((await headers()).get('host'));
	// The refresh token outlives the access token, so it still says "signed in" when the short
	// one has expired and is about to be renewed. Whether it is valid is checked afterwards.
	const authHint = (await cookies()).get('refreshToken') ? 'user' : 'guest';
	const skin = brand.skin ?? DEFAULT_BRAND_SKIN;
	const isFlat = isFlatSkin(skin);
	const darkCss =
		brand.colorPrimaryDark && skin !== 'capsule' && skin !== 'ridge'
			? `@media (prefers-color-scheme: dark) { :root { --color-primary: ${brand.colorPrimaryDark};${isFlat ? ` --color-accent: ${brand.colorPrimaryDark};` : ''} } }`
			: '';
	const toneCss =
		skin === 'ridge'
			? ridgeToneCss(await serverFetch<Category[]>('/categories').catch(() => []))
			: '';

	if (!googleClientId) {
		throw new Error('Missing GOOGLE_CLIENT_ID environment variable');
	}

	return (
		<html
			lang={locale}
			translate="no"
			data-skin={skin}
			className={`notranslate ${fontSans.variable} ${fontMontserrat.variable} ${fontJost.variable} ${geistMono.variable}`}
			suppressHydrationWarning
		>
			<head>
				{/* A minimal or listing site runs on one colour: the accent follows the primary, which also
				    flattens every primary-to-accent gradient on the way. */}
				<style>{`:root { --color-primary: ${brand.colorPrimary}; --color-accent: ${isFlat ? brand.colorPrimary : brand.colorAccent}; --brand-accent: ${brand.colorAccent}; --brand-bar: ${brand.colorPrimary}; }${darkCss}${toneCss}`}</style>
				{/* Read at request time so the API origin follows the running
				    environment instead of being frozen into the built bundle. */}
				<script
					dangerouslySetInnerHTML={{
						__html: `window.__PUBLIC_API_URL__=${JSON.stringify(process.env.PUBLIC_API_URL ?? '')};`,
					}}
				/>
				{/* Umami: cookie-less analytics, so no consent banner is needed. The id is
				    per-deployment, and omitting it simply leaves local runs untracked. */}
				{process.env.UMAMI_WEBSITE_ID && (
					<script
						defer
						src="https://cloud.umami.is/script.js"
						data-website-id={process.env.UMAMI_WEBSITE_ID}
					/>
				)}
			</head>
			<body
				className={`flex min-h-dvh flex-col text-black antialiased dark:text-white ${
					skin === 'soft'
						? 'bg-gray-50 dark:bg-gray-900'
						: skin === 'drawer'
							? 'bg-stone-50 dark:bg-neutral-950'
							: skin === 'capsule' || skin === 'ridge'
								? 'bg-white'
								: isFlat
								? skin === 'listing'
									? 'bg-slate-50 dark:bg-neutral-950'
									: 'bg-white dark:bg-neutral-950'
								: 'bg-gray-100 dark:bg-gray-900'
				}`}
			>
				<BrandProvider brand={brand}>
					<AuthHintProvider hint={authHint}>
						<QueryProvider>
							<GoogleProvider clientId={googleClientId}>
								<HeaderWrapper />
								<MainContent>{children}</MainContent>
								<Footer />
								<ModalRoot />
								<BottomNavbar />
								<ToastContainer />
								<IconTooltips />
								<SourceRefTracker />
							</GoogleProvider>
						</QueryProvider>
					</AuthHintProvider>
				</BrandProvider>
			</body>
		</html>
	);
}
