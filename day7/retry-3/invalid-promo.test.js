import { test } from "node:test";
import assert from "node:assert/strict";
import { makeStore } from "../../tests/helpers.js";
import { getOrder } from "../../shop/js/delivery/order.js";
import { ValidationError } from "../../shop/js/errors.js";

test("неверный промокод сохраняет сумму, действующий код и число событий", () => {
  const store = makeStore();
  let events = 0;
  store.addEventListener("statechange", () => {
    events++;
  });

  store.add("cable");
  store.applyPromo("SALE15");

  const before = getOrder(store, "courier");
  const eventsBefore = events;
  assert.equal(before.total.kopecks, 32441);
  assert.equal(eventsBefore, 2);

  assert.throws(() => store.applyPromo("BAD"), ValidationError);

  const after = getOrder(store, "courier");
  assert.equal(store.snapshot.cart.promoCode, "SALE15");
  assert.equal(after.total.equals(before.total), true);
  assert.equal(events, eventsBefore);
});
