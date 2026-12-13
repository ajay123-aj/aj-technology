/**
 * On a throttled collect, still persist latest client/server-derived fields (IP, UA,
 * pageUrl, geo, FCM, …) and bump visitCount. Does **not** move `lastSyncedAt`, so
 * the LEAD_SYNC_INTERVAL_MS window stays anchored to the last full sync.
 */
function applyThrottledLeadCollect(lead, patch) {
  lead.visitCount = (lead.visitCount || 0) + 1;
  Object.assign(lead, patch);
  if (patch.lifetimeOpenCount !== undefined) {
    lead.lifetimeOpenCount = Math.max(lead.lifetimeOpenCount || 0, patch.lifetimeOpenCount);
  }
}

module.exports = { applyThrottledLeadCollect };
