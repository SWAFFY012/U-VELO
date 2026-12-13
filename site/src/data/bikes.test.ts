import test from "node:test";
import assert from "node:assert/strict";
import { rentBikes, buyoutBikes, minRentWeek, bikePackages } from "./bikes.ts";

test("каталог аренды сохраняет все четыре модели, с подтверждённым тарифом U2", () => {
  assert.deepEqual(rentBikes.map((bike) => bike.name), ["Wenbox U2", "Wenbox U2 Pro", "Strong 350Z (U7 Pro)", "Wenbox U7"]);
  assert.equal(rentBikes.find((bike) => bike.slug === "wenbox-u2")?.rent.week, 4900);
  assert.equal(minRentWeek, 4900);
});

test("каталог выкупа содержит подтверждённый тариф U2 Pro с двумя АКБ", () => {
  assert.deepEqual(buyoutBikes.map((bike) => bike.name), ["Wenbox U2 Pro", "Strong 350Z (U7 Pro)", "Wenbox U7"]);
  const offer = buyoutBikes.find((bike) => bike.slug === "wenbox-u2-pro")?.buyout;
  assert.equal(offer?.week, 8050);
  assert.equal(offer?.weeks, 26);
  assert.equal(offer?.batteryLabel, "2 × 60 В / 45 А·ч");
});

test("Wenbox U7 — два тарифа аренды и выкуп на 26 недель", () => {
  const u7 = rentBikes.find((bike) => bike.slug === "wenbox-u7");
  assert.ok(u7);
  assert.deepEqual(bikePackages(u7, "rent"), [
    { batteryLabel: "Без аккумулятора", week: 4900 },
    { batteryLabel: "1 × 60 В / 55 А·ч", week: 7400 },
  ]);
  assert.equal(u7?.buyout?.weeks, 26);
  assert.equal(u7?.buyout?.batteryIncluded, false);
  assert.equal(u7?.buyout?.week, 4900);
  assert.deepEqual(u7?.additionalBuyouts?.map(o => [o.batteryLabel, o.week]), [["1 × 60 В / 55 А·ч", 7400]]);
});

test("Strong 350Z предлагает две комплектации с аккумулятором на 26 недель", () => {
  const strong = buyoutBikes.find((bike) => bike.slug === "strong-gs350");
  assert.equal(strong?.buyout?.weeks, 26);
  assert.equal(strong?.rent.week, 4900);
  assert.deepEqual(strong?.rent.weeklyPackages, [
    { batteryLabel: "Без аккумулятора", week: 4900 },
    { batteryLabel: "С одним аккумулятором", week: 6700 },
    { batteryLabel: "С двумя аккумуляторами", week: 7400 },
  ]);
  assert.deepEqual(strong?.additionalBuyouts?.map(({ batteryLabel, week }) => [batteryLabel, week]), [
    ["С одним аккумулятором", 6700],
    ["С двумя аккумуляторами", 7400],
  ]);
});
