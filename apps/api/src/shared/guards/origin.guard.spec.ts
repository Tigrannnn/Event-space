import { ExecutionContext } from '@nestjs/common';
import { AppErrorCode } from '@event-space/shared';
import { OriginGuard } from './origin.guard';

const guard = new OriginGuard(['https://brand.example.com/', ' https://second.example.com', '']);

function run(method: string, headers: Record<string, string> = {}): boolean {
	const request = { method, headers: { host: 'api.example.com', ...headers } };
	return guard.canActivate({
		switchToHttp: () => ({ getRequest: () => request }),
	} as ExecutionContext);
}

function refusal(method: string, headers: Record<string, string>): unknown {
	try {
		run(method, headers);
	} catch (error) {
		return error;
	}
	return null;
}

describe('OriginGuard', () => {
	it.each(['https://brand.example.com', 'https://second.example.com'])(
		'lets a listed site change data: %s',
		(origin) => {
			expect(run('POST', { origin })).toBe(true);
		},
	);

	it.each(['POST', 'PUT', 'PATCH', 'DELETE'])('refuses %s from a site not listed', (method) => {
		expect(refusal(method, { origin: 'https://evil.example.org' })).toMatchObject({
			code: AppErrorCode.FORBIDDEN,
		});
	});

	it.each([
		'null',
		'http://brand.example.com',
		'https://brand.example.com.evil.org',
		'https://other.example.com',
	])('is not fooled by a look-alike: %s', (origin) => {
		expect(refusal('POST', { origin })).toMatchObject({ code: AppErrorCode.FORBIDDEN });
	});

	it('leaves reads to CORS', () => {
		expect(run('GET', { origin: 'https://evil.example.org' })).toBe(true);
	});

	it('lets servers through: they send no origin', () => {
		expect(run('POST')).toBe(true);
	});

	it('lets a site through that proxies the API under its own host', () => {
		expect(run('POST', { origin: 'https://api.example.com' })).toBe(true);
		expect(
			run('POST', { origin: 'http://localhost:3000', 'x-forwarded-host': 'localhost:3000' }),
		).toBe(true);
	});
});
