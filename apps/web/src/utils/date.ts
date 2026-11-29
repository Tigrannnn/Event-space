/**
 * Date formatting utilities
 */

import {
	APP_TIME_ZONE,
	APP_TIME_ZONE_NAME,
	formatZoneOffset,
	getZonedMonthIndex,
	LocaleIntlEnum,
} from '@event-space/shared';

const getValidDate = (date: string | Date | null | undefined): Date | null => {
	if (!date) return null;

	const parsedDate = typeof date === 'string' ? new Date(date) : date;
	return parsedDate instanceof Date && !Number.isNaN(parsedDate.getTime()) ? parsedDate : null;
};

/**
 * Month names `Intl.DateTimeFormat` cannot be trusted to agree on across environments.
 *
 * A month name isn't just a translation — Russian and Armenian both inflect it when it follows a
 * day number ("15 августа", genitive, not the nominative "август"), so `Intl` earns its keep for
 * the grammar. What it does not reliably do is agree with itself: the same `{month:'short'}`
 * call for `hy-AM` produced "օգս" in Node and "ԱՎԳ" in one browser's more limited locale data.
 * Since the same code runs once on the server and once in the browser, that disagreement isn't
 * cosmetic — it's a guaranteed hydration mismatch, React comparing the two renders as strings.
 *
 * These twelve-entry tables were read out of Node's own (correct, full-ICU) `Intl` output for
 * `{day:'numeric', month:'short'|'long'}` — the inflected form each locale actually uses next to
 * a day number — and are then used verbatim on both server and client, so there is nothing left
 * for the two environments to disagree about.
 */
const MONTH_NAMES: Record<LocaleIntlEnum, { short: string[]; long: string[] }> = {
	'en-US': {
		short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
		long: [
			'January', 'February', 'March', 'April', 'May', 'June',
			'July', 'August', 'September', 'October', 'November', 'December',
		],
	},
	'ru-RU': {
		short: ['янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
		long: [
			'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
			'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
		],
	},
	'hy-AM': {
		short: ['հնվ', 'փտվ', 'մրտ', 'ապր', 'մյս', 'հնս', 'հլս', 'օգս', 'սեպ', 'հոկ', 'նոյ', 'դեկ'],
		long: [
			'հունվարի', 'փետրվարի', 'մարտի', 'ապրիլի', 'մայիսի', 'հունիսի',
			'հուլիսի', 'օգոստոսի', 'սեպտեմբերի', 'հոկտեմբերի', 'նոյեմբերի', 'դեկտեմբերի',
		],
	},
};

/**
 * Renders a date via `Intl.DateTimeFormat`, but with the `month` part's text replaced by our own
 * table. Everything else — digit order, punctuation, whether the month leads or trails the day —
 * still comes from Intl: that structure is locale convention, not a glyph lookup, and hasn't shown
 * any sign of disagreeing between environments the way names and symbols do.
 */
function formatWithOwnedMonth(
	date: Date,
	locale: LocaleIntlEnum,
	options: Intl.DateTimeFormatOptions,
	monthForm: 'short' | 'long',
	inAppTimeZone = false,
): string {
	const parts = new Intl.DateTimeFormat(
		locale,
		inAppTimeZone ? { ...options, timeZone: APP_TIME_ZONE } : options,
	).formatToParts(date);
	const monthIndex = inAppTimeZone ? getZonedMonthIndex(date) : date.getMonth();
	const month = MONTH_NAMES[locale][monthForm][monthIndex];

	return parts.map((part) => (part.type === 'month' ? month : part.value)).join('');
}

const zoneOffsetLabel = (date: Date): string => formatZoneOffset(date, APP_TIME_ZONE);

export const formatZoneName = (locale: LocaleIntlEnum, date: Date = new Date()): string => {
	const language = locale.slice(0, 2) as keyof typeof APP_TIME_ZONE_NAME;
	return `${APP_TIME_ZONE_NAME[language]} (${zoneOffsetLabel(date)})`;
};

export const formatDateYear = (date: string | Date | null | undefined, locale: LocaleIntlEnum): string => {
	const d = getValidDate(date);
	if (!d) return '';

	return formatWithOwnedMonth(d, locale, { day: 'numeric', month: 'long', year: 'numeric' }, 'long');
};

export const formatDayMonth = (date: string | Date | null | undefined, locale: LocaleIntlEnum): string => {
	const d = getValidDate(date);
	if (!d) return '';

	return formatWithOwnedMonth(d, locale, { day: 'numeric', month: 'long' }, 'long', true);
};

export const formatDateShort = (date: string | Date | null | undefined, locale: LocaleIntlEnum): string => {
	const d = getValidDate(date);
	if (!d) return '';

	return formatWithOwnedMonth(d, locale, { day: 'numeric', month: 'short' }, 'short');
};

export const formatDateTime = (date: string | Date | null | undefined, locale: LocaleIntlEnum): string => {
	const d = getValidDate(date);
	if (!d) return '';

	// Built as two separate formatters joined by a literal comma, not one combined call — so the
	// join character is ours to control rather than whatever phrasing a locale's own date+time
	// pattern would use ("at", "в", none at all), which is a second axis environments could differ
	// on independently of the month name.
	const datePart = formatWithOwnedMonth(
		d,
		locale,
		{ month: 'short', day: 'numeric' },
		'short',
		true,
	);
	// 24-hour everywhere, stated rather than left to the locale: English would otherwise print
	// "7:00 PM" while Russian and Armenian print "19:00" for the same departure.
	const timePart = new Intl.DateTimeFormat(locale, {
		timeZone: APP_TIME_ZONE,
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		hourCycle: 'h23',
	}).format(d);

	return `${datePart}, ${timePart}`;
};

const RELATIVE_THRESHOLDS: Array<{ unit: Intl.RelativeTimeFormatUnit; seconds: number }> = [
	{ unit: 'year', seconds: 60 * 60 * 24 * 365 },
	{ unit: 'month', seconds: 60 * 60 * 24 * 30 },
	{ unit: 'day', seconds: 60 * 60 * 24 },
	{ unit: 'hour', seconds: 60 * 60 },
	{ unit: 'minute', seconds: 60 },
];

/**
 * "2 hours ago" in the user's language.
 *
 * Uses `Intl.RelativeTimeFormat`, so the wording and pluralisation come from the platform rather
 * than needing a translation key per unit and count — English "1 day"/"2 days", Russian's three
 * plural forms, and so on. That coverage is exactly what a hand-rolled table would have to
 * reimplement, so unlike the month names above, this one is left to Intl; it is used only inside
 * the admin dashboard's activity feed, not on any page a first-time visitor's browser would need
 * to agree with the server about.
 */
export const formatRelativeTime = (
	date: string | Date | null | undefined,
	locale: LocaleIntlEnum,
): string => {
	const d = getValidDate(date);
	if (!d) return '';

	const elapsedSeconds = (d.getTime() - Date.now()) / 1000;
	const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

	for (const { unit, seconds } of RELATIVE_THRESHOLDS) {
		if (Math.abs(elapsedSeconds) >= seconds) {
			return formatter.format(Math.round(elapsedSeconds / seconds), unit);
		}
	}

	return formatter.format(Math.round(elapsedSeconds), 'second');
};

type DurationUnit = 'day' | 'hour' | 'minute';

/**
 * Unit words for durations, owned for the same reason as the month names above. Russian needs
 * three forms, picked with `Intl.PluralRules` (plural *categories* are stable across environments;
 * it's the displayed words that have been seen to differ). Armenian doesn't inflect after a number.
 */
const DURATION_UNITS: Record<LocaleIntlEnum, Record<DurationUnit, Partial<Record<Intl.LDMLPluralRule, string>>>> = {
	'en-US': {
		day: { one: 'day', other: 'days' },
		hour: { one: 'hour', other: 'hours' },
		minute: { one: 'minute', other: 'minutes' },
	},
	'ru-RU': {
		day: { one: 'день', few: 'дня', many: 'дней', other: 'дня' },
		hour: { one: 'час', few: 'часа', many: 'часов', other: 'часа' },
		minute: { one: 'минута', few: 'минуты', many: 'минут', other: 'минуты' },
	},
	'hy-AM': {
		day: { other: 'օր' },
		hour: { other: 'ժամ' },
		minute: { other: 'րոպե' },
	},
};

function formatDurationUnit(count: number, unit: DurationUnit, locale: LocaleIntlEnum): string {
	const forms = DURATION_UNITS[locale][unit];
	const category = new Intl.PluralRules(locale).select(count);
	return `${count} ${forms[category] ?? forms.other}`;
}

/**
 * Event length (stored in minutes) in the largest units that read naturally: "2 дня",
 * "1 день 18 часов", "3 часа 30 минут", "45 минут". From a day up, minutes are dropped —
 * nobody plans a multi-day tour to the minute.
 */
export const formatDuration = (totalMinutes: number, locale: LocaleIntlEnum): string => {
	const minutesTotal = Math.max(0, Math.round(totalMinutes));
	const days = Math.floor(minutesTotal / (60 * 24));
	const hours = Math.floor((minutesTotal % (60 * 24)) / 60);
	const minutes = minutesTotal % 60;

	const parts: string[] = [];
	if (days) parts.push(formatDurationUnit(days, 'day', locale));
	if (hours) parts.push(formatDurationUnit(hours, 'hour', locale));
	if (!days && (minutes || !hours)) parts.push(formatDurationUnit(minutes, 'minute', locale));

	return parts.join(' ');
};

export const formatTime = (date: string | Date | null | undefined, locale: LocaleIntlEnum): string => {
	const d = getValidDate(date);
	if (!d) return '';

	const time = new Intl.DateTimeFormat(locale, {
		timeZone: APP_TIME_ZONE,
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		hourCycle: 'h23',
	}).format(d);

	return time;
};

export const formatDateTimeZone = (
	date: string | Date | null | undefined,
	locale: LocaleIntlEnum,
): string => {
	const d = getValidDate(date);
	if (!d) return '';

	return `${formatDateTime(d, locale)} · ${formatZoneName(locale, d)}`;
};

export const formatTimeZone = (
	date: string | Date | null | undefined,
	locale: LocaleIntlEnum,
): string => {
	const d = getValidDate(date);
	if (!d) return '';

	return `${formatTime(d, locale)} · ${formatZoneName(locale, d)}`;
};
