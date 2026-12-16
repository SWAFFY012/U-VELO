import test from "node:test";
import assert from "node:assert/strict";
import { rentBikes, buyoutBikes, minRentWeek, bikePackages } from "./bikes.ts";

test("аренда только U2 и U2 Pro, выкуп всех моделей на 26 недель", () => {
  assert.deepEqual(rentBikes.map(b => b.slug), ["wenbox-u2", "wenbox-u2-pro"]);
  assert.equal(minRentWeek, 4900);
  assert.equal(buyoutBikes.length, 4);
  for (const [slug, rent, buy] of [
    ["wenbox-u2", [4900, 6300, 5600, 7000], [6300, 7700, 7000, 9800]],
    ["wenbox-u2-pro", [4900, 6300, 5600, 7000], [6300, 7700, 7000, 9800]],
    ["strong-gs350", [], [7350, 10150]],
    ["wenbox-u7", [], [7350, 10150]],
  ] as const) {
    const bike = buyoutBikes.find(b => b.slug === slug);
    assert.ok(bike);
    assert.equal(bike.buyout?.weeks, 26);
    assert.equal(bike.rent.week, rent[0] ?? null);
    for (const mode of ["rent", "buyout"] as const) {
      const prices = mode === "rent" ? rent : buy;
      assert.deepEqual(bikePackages(bike, mode).map(p => [p.week, p.batteryLabel]),
        prices.map((price, i) => [price, `${i % 2 + 1} АКБ · 60 В / ${prices.length === 4 && i < 2 ? 45 : 55} А·ч`]));
    }
  }
});
