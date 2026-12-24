import { test } from "node:test";
import assert from "node:assert/strict";
import { makeStore } from "./helpers.js";
import { getOrder } from "../shop/js/delivery/order.js";
import { ValidationError } from "../shop/js/errors.js";

test("SALE15 изменяет порог доставки, сброс промокода возвращает бесплатную доставку", () => {
  const store = makeStore();
  const method = "courier";

  store.add("keyboard");

  let order = getOrder(store, method);

  assert.equal(order.subtotal.kopecks, 349000);
  assert.equal(order.discount.kopecks, 0);
  assert.equal(order.goods.kopecks, 349000);
  assert.equal(order.shipping.kopecks, 0);
  assert.equal(order.total.kopecks, 349000);

  store.applyPromo("SALE15");

  order = getOrder(store, method);

  assert.equal(order.subtotal.kopecks, 349000);
  assert.equal(order.discount.kopecks, 52350);
  assert.equal(order.goods.kopecks, 296650);
  assert.equal(order.shipping.kopecks, 29900);
  assert.equal(order.total.kopecks, 326550);
  assert.equal(store.totals.payable.kopecks, 296650);

  store.applyPromo(null);

  order = getOrder(store, method);

  assert.equal(order.subtotal.kopecks, 349000);
  assert.equal(order.discount.kopecks, 0);
  assert.equal(order.goods.kopecks, 349000);
  assert.equal(order.shipping.kopecks, 0);
  assert.equal(order.total.kopecks, 349000);
});

test("изменения корзины создают события, ошибка и чтение заказа — нет", () => {
  const store = makeStore();
  let events = 0;

  // Подписываемся после загрузки каталога
  store.addEventListener("statechange", () => {
    events++;
  });

  // Первое изменение
  store.add("cable");
  assert.equal(events, 1);

  // Второе изменение
  store.applyPromo("SALE15");
  assert.equal(events, 2);

  // Запоминаем состояние магазина
  const snapshot = store.snapshot;

  // Проверяем ошибочный промокод
  assert.throws(() => store.applyPromo("BAD"), ValidationError);

  // Состояние и число событий не изменились
  assert.deepEqual(store.snapshot, snapshot);
  assert.equal(events, 2);

  // Дважды считываем расчёт заказа
  getOrder(store, "courier");
  getOrder(store, "courier");

  // Чтение не изменяет состояние
  assert.deepEqual(store.snapshot, snapshot);
  assert.equal(events, 2);
});
