import { z } from 'zod';

export const AnalyticsEventScalarFieldEnumSchema = z.enum(['id','type','visitorId','day','targetKey','eventId','sourceRef','fingerprint','createdAt']);

export default AnalyticsEventScalarFieldEnumSchema;
