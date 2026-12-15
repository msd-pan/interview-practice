import type { Shipment } from "~/types/shipment/shipment.type";

export const shipmentFixtures: readonly Shipment[] = [
  { id: 1, name: "Apple", quantity: 1, destination: "rack1" },
  { id: 2, name: "Banana", quantity: 3, destination: "rack2" },
  { id: 3, name: "Orange", quantity: 4, destination: "rack3" },
  { id: 4, name: "Tangerine", quantity: 5, destination: "rack4" },
];

export function countSelectedShipments(ids: unknown): number {
  if (!Array.isArray(ids) || !ids.length) return 0;
  const known = new Set(shipmentFixtures.map((row) => row.id));
  return ids.every((id) => known.has(id)) ? new Set(ids).size : 0;
}
