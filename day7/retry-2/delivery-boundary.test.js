import { test } from "node:test";
import assert from "node:assert/strict";
import { Money } from "../../shop/js/models/Money.js";
import { quote } from "../../shop/js/delivery/quote.js";

test("на одну копейку ниже порога курьер стоит 299 рублей", () => {
  const order = quote({
    goods: Money.fromKopecks(299999),
    hasItems: true,
    method: "courier",
  });

  assert.equal(order.shipping.kopecks, 29900);
  assert.equal(order.total.kopecks, 329899);
});

test("ровно на пороге курьер бесплатный", () => {
  const order = quote({
    goods: Money.fromKopecks(300000),
    hasItems: true,
    method: "courier",
  });

  assert.equal(order.shipping.kopecks, 0);
  assert.equal(order.total.kopecks, 300000);
});
