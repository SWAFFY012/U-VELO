import test from "node:test";
import assert from "node:assert/strict";
import { rentBikes, buyoutBikes, minRentWeek } from "./bikes.ts";

test("каталог аренды сохраняет все три модели, с подтверждённым тарифом U2", () => {
  assert.deepEqual(rentBikes.map((bike) => bike.name), ["Wenbox U2", "Wenbox U2 Pro", "Strong 350Z (U7 Pro)"]);
  assert.equal(rentBikes.find((bike) => bike.slug === "wenbox-u2")?.rent.week, 4900);
  assert.equal(minRentWeek, 4900);
});

test("каталог выкупа содержит подтверждённый тариф U2 Pro с двумя АКБ", () => {
  assert.deepEqual(buyoutBikes.map((bike) => bike.name), ["Wenbox U2 Pro", "Strong 350Z (U7 Pro)", "Wenbox U7"]);
  const offer = buyoutBikes.find((bike) => bike.slug === "wenbox-u2-pro")?.buyout;
  assert.equal(offer?.week, 8050);
  assert.equal(offer?.weeks, 26);
  assert.equal(offer?.batteryLabel, "2 × 60 В / 45 А·ч");
  assert.equal(buyoutBikes.find((bike) => bike.slug === "wenbox-u7")?.buyout?.week, 7400);
});

test("Wenbox U7 имеет отдельный тариф выкупа для двух аккумуляторов", () => {
  const u7 = buyoutBikes.find((bike) => bike.slug === "wenbox-u7");
  assert.deepEqual(u7 && { ...u7.additionalBuyouts?.[0], requirements: undefined }, {
    week: 10000,
    batteryLabel: "2 × 60 В / 55 А·ч",
    rangeKm: 225,
    noDeposit: true,
    requirements: undefined,
  });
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
