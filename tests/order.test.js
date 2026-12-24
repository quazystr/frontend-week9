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

  store.addEventListener("statechange", () => {
    events++;
  });

  store.add("cable");
  assert.equal(events, 1);

  store.applyPromo("SALE15");
  assert.equal(events, 2);

  const snapshot = store.snapshot;

  assert.throws(() => store.applyPromo("BAD"), ValidationError);
  assert.deepEqual(store.snapshot, snapshot);
  assert.equal(events, 2);

  getOrder(store, "courier");
  getOrder(store, "courier");

  assert.deepEqual(store.snapshot, snapshot);
  assert.equal(events, 2);
});

test("восстановление корзины пропускает неизвестный товар и сохраняет скидку", () => {
  const store = makeStore();

  // Восстанавливаем сохранённую корзину
  const problems = store.restore({
    version: 1,
    items: [
      { productId: "cable", quantity: 3 },
      { productId: "gone", quantity: 1 },
    ],
    promoCode: "SALE15",
  });

  // Проверяем список проблем
  assert.deepEqual(problems, ["Товар gone не найден в каталоге"]);

  // Проверяем восстановленные позиции
  assert.deepEqual(store.snapshot.cart.items, [
    { productId: "cable", quantity: 3 },
  ]);

  assert.equal(store.snapshot.cart.promoCode, "SALE15");

  // Проверяем расчёт заказа
  const order = getOrder(store, "courier");

  assert.equal(order.subtotal.kopecks, 8970);
  assert.equal(order.discount.kopecks, 1346);
  assert.equal(order.goods.kopecks, 7624);
  assert.equal(order.shipping.kopecks, 29900);
  assert.equal(order.total.kopecks, 37524);

  // Проверяем независимость нового хранилища
  const second = makeStore();

  assert.deepEqual(second.snapshot.cart.items, []);
  assert.equal(second.snapshot.cart.promoCode, null);
});
