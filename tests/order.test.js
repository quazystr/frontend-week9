import { test } from "node:test";
import assert from "node:assert/strict";
import { makeStore } from "./helpers.js";
import { getOrder } from "../shop/js/delivery/order.js";

test("SALE15 изменяет порог доставки, сброс промокода возвращает бесплатную доставку", () => {
  const store = makeStore();
  const method = "courier";

  // 1. Добавляем клавиатуру без скидки
  store.add("keyboard");

  let order = getOrder(store, method);

  assert.equal(order.subtotal.kopecks, 349000);
  assert.equal(order.discount.kopecks, 0);
  assert.equal(order.goods.kopecks, 349000);
  assert.equal(order.shipping.kopecks, 0);
  assert.equal(order.total.kopecks, 349000);

  // 2. Применяем скидку 15%
  store.applyPromo("SALE15");

  order = getOrder(store, method);

  assert.equal(order.subtotal.kopecks, 349000);
  assert.equal(order.discount.kopecks, 52350);
  assert.equal(order.goods.kopecks, 296650);
  assert.equal(order.shipping.kopecks, 29900);
  assert.equal(order.total.kopecks, 326550);
  assert.equal(store.totals.payable.kopecks, 296650);

  // 3. Сбрасываем промокод
  store.applyPromo(null);

  order = getOrder(store, method);

  assert.equal(order.subtotal.kopecks, 349000);
  assert.equal(order.discount.kopecks, 0);
  assert.equal(order.goods.kopecks, 349000);
  assert.equal(order.shipping.kopecks, 0);
  assert.equal(order.total.kopecks, 349000);
});
