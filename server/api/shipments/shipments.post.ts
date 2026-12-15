import { countSelectedShipments } from "../../utils/shipmentFixtures";

export default defineEventHandler(async (event) => {
  const body = await readBody<{ ids?: unknown } | null>(event);
  const updated = countSelectedShipments(body?.ids);
  if (!updated) {
    throw createError({ statusCode: 400, statusMessage: "Select valid shipment IDs" });
  }
  // Acknowledge the selection only. GET always returns the original fixtures.
  return { ok: true, updated };
});
