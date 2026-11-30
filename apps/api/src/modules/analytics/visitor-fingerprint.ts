import { createHmac } from 'node:crypto';
import { isIPv6 } from 'node:net';

interface FingerprintInput {
	ip: string | undefined;
	userAgent: string | undefined;
	device: string | undefined;
}

function expandIpv6(ip: string): string[] {
	const [head, tail] = ip.split('%')[0].split('::');
	const left = head ? head.split(':') : [];
	const right = tail ? tail.split(':') : [];
	const gap = tail === undefined ? 0 : Math.max(0, 8 - left.length - right.length);
	return [...left, ...Array<string>(gap).fill('0'), ...right].map((group) =>
		group.padStart(4, '0').toLowerCase(),
	);
}

export function networkOf(ip: string): string {
	const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
	if (mapped) return mapped[1];
	return isIPv6(ip) ? expandIpv6(ip).slice(0, 4).join(':') : ip;
}

export function visitorFingerprint(
	{ ip, userAgent, device }: FingerprintInput,
	secret: string,
): string | null {
	if (!ip || !userAgent) return null;

	return createHmac('sha256', secret)
		.update(JSON.stringify(['analytics', networkOf(ip), userAgent, device ?? '']))
		.digest('hex');
}
