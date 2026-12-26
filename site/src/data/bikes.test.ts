import test from "node:test";
import assert from "node:assert/strict";
import { rentBikes, buyoutBikes, minRentWeek, bikePackages } from "./bikes.ts";

test("аренда только U2 и U2 Pro (5 комплектаций включая Без АКБ), выкуп всех моделей на 26 недель", () => {
  assert.deepEqual(rentBikes.map(b => b.slug), ["wenbox-u2", "wenbox-u2-pro"]);
  assert.equal(minRentWeek, 3500);
  assert.equal(buyoutBikes.length, 4);
  for (const [slug, rent, buy] of [
    ["wenbox-u2", [3500, 4900, 5600, 6300, 7000], [6300, 7700, 7000, 9800]],
    ["wenbox-u2-pro", [3500, 4900, 5600, 6300, 7000], [6300, 7700, 7000, 9800]],
    ["strong-gs350", [], [7350, 10150]],
    ["wenbox-u7", [], [7350, 10150]],
  ] as const) {
    const bike = buyoutBikes.find(b => b.slug === slug);
    assert.ok(bike);
    assert.equal(bike.buyout?.weeks, 26);
    assert.equal(bike.rent.week, rent[0] ?? null);
    assert.deepEqual(bikePackages(bike, "rent").map(p => p.week), [...rent]);
    assert.deepEqual(bikePackages(bike, "buyout").map(p => p.week), [...buy]);
  }
  const u7 = buyoutBikes.find(b => b.slug === "wenbox-u7");
  assert.ok(u7?.buyout?.requirements.includes("Паспорт РФ с любой пропиской"));
});
