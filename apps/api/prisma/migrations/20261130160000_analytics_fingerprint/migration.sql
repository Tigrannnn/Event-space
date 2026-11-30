-- AlterTable
ALTER TABLE "analytics_events" ADD COLUMN     "fingerprint" VARCHAR(64);

-- CreateIndex
CREATE INDEX "analytics_events_visitor_id_idx" ON "analytics_events"("visitor_id");

-- CreateIndex
CREATE INDEX "analytics_events_fingerprint_created_at_idx" ON "analytics_events"("fingerprint", "created_at");

