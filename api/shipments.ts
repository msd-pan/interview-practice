import type { Shipment } from "~/types/shipment/shipment.type";

const endpoint = "/api/shipments/shipments";

export async function retrieveShipments() {
  const result = await $fetch<{ ok: boolean; data: Shipment[] }>(endpoint);
  if (!result.ok) throw new Error("Could not load shipments");
  return result.data;
}

export async function submitUpdatedShipments(ids: number[]) {
  const result = await $fetch<{ ok: boolean; updated: number }>(endpoint, {
    method: "POST",
    body: { ids },
  });
  if (!result.ok || result.updated !== new Set(ids).size) {
    throw new Error("Selection was not acknowledged");
  }
}
