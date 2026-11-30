const BOT_PATTERN =
	/bot|crawl|spider|slurp|headless|lighthouse|preview|compatible;|facebookexternalhit|facebookcatalog|meta-external|googleother|google-|whatsapp|vkshare|censys|zgrab|expanse|phantomjs|puppeteer|playwright|selenium|curl|wget|python|axios|node-fetch|go-http|okhttp|java\//i;

export function isBot(userAgent: string | undefined): boolean {
	return !userAgent || BOT_PATTERN.test(userAgent);
}
