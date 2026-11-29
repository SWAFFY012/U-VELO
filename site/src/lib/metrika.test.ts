import assert from "node:assert/strict";
import { test } from "node:test";
import { goalForHref } from "./metrika-goals.ts";

test("определяет цели по ссылкам контактов", () => {
  assert.equal(goalForHref("tel:+79815352202"), "phone_click");
  assert.equal(goalForHref("https://t.me/U_Velo"), "telegram_click");
  assert.equal(goalForHref("https://wa.me/79815352202"), "whatsapp_click");
  assert.equal(goalForHref("https://www.avito.ru/brands/abc"), "avito_click");
});

test("не ставит цели на обычные ссылки", () => {
  assert.equal(goalForHref("/uslugi/arenda"), null);
  assert.equal(goalForHref("https://yandex.ru/maps/2/"), null);
  assert.equal(goalForHref("https://example.com/t.me/x"), null);
});
