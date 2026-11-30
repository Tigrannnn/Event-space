import { AdminAnalyticsService } from './admin-analytics.service';

interface BookingInput {
	userId: string;
	role?: string;
	byAdmin?: boolean;
	sourceId?: string | null;
}

function setup(bookings: BookingInput[]) {
	const rows = bookings.map(({ userId, role = 'USER', byAdmin = false, sourceId = null }) => ({
		userId,
		user: { role },
		sourceId,
		createdByAdminId: byAdmin ? 'admin' : null,
		amount: 100,
		occurrence: { eventId: 'tour' },
	}));
	const prisma = {
		$queryRaw: jest.fn().mockResolvedValue([]),
		booking: { findMany: jest.fn().mockResolvedValue(rows) },
		source: { findMany: jest.fn().mockResolvedValue([]) },
		favorite: { groupBy: jest.fn().mockResolvedValue([]) },
		event: { findMany: jest.fn().mockResolvedValue([{ id: 'tour', translations: [] }]) },
	};
	return new AdminAnalyticsService(prisma as never);
}

describe('AdminAnalyticsService', () => {
	it('counts a person who booked twice once, and their bookings twice', async () => {
		const { totals } = await setup([
			{ userId: 'aram' },
			{ userId: 'aram' },
			{ userId: 'lilit' },
		]).sources('2026-11-27', '2026-11-29');

		expect(totals).toMatchObject({ bookedPeople: 2, bookings: 3, amount: 300 });
	});

	it('leaves out bookings added by an admin or made from an admin account', async () => {
		const { totals } = await setup([
			{ userId: 'aram', byAdmin: true },
			{ userId: 'boss', role: 'ADMIN' },
			{ userId: 'lilit' },
		]).sources('2026-11-27', '2026-11-29');

		expect(totals).toMatchObject({ bookedPeople: 1, bookings: 3 });
	});

	it('counts a person in each source they booked from, and once in total', async () => {
		const { totals, rows } = await setup([
			{ userId: 'aram', sourceId: 'instagram' },
			{ userId: 'aram', sourceId: 'direct' },
		]).sources('2026-11-27', '2026-11-29');

		expect(rows.map((row) => row.bookedPeople)).toEqual([1, 1]);
		expect(totals.bookedPeople).toBe(1);
	});

	it('counts people in the funnel of a tour too', async () => {
		const [row] = await setup([{ userId: 'aram' }, { userId: 'aram' }]).tours(
			'2026-11-27',
			'2026-11-29',
		);

		expect(row.booked).toBe(1);
	});
});
