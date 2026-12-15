import test from "node:test";
import assert from "node:assert/strict";
import { countSelectedShipments, shipmentFixtures } from "../server/utils/shipmentFixtures.ts";

test("counts distinct IDs without changing the fixture list", () => {
  assert.equal(countSelectedShipments([1, 2, 1]), 2);
  assert.equal(shipmentFixtures.length, 4);
});

test("rejects missing, malformed and partly invalid selections", () => {
  for (const input of [null, undefined, [], "1", [1, "2"], [1, 99], [1.5]]) {
    assert.equal(countSelectedShipments(input), 0);
  }
});
