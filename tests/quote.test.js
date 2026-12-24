import { test } from "node:test";
import assert from "node:assert/strict";
import { Money } from "../shop/js/models/Money.js";
import { quote } from "../shop/js/delivery/quote.js";

// Все сценарии из таблицы решений
const cases = [
  {
    goods: 0,
    hasItems: false,
    method: "courier",
    shipping: 0,
    total: 0,
  },
  {
    goods: 0,
    hasItems: true,
    method: "courier",
    shipping: 29900,
    total: 29900,
  },
  {
    goods: 299999,
    hasItems: true,
    method: "courier",
    shipping: 29900,
    total: 329899,
  },
  {
    goods: 300000,
    hasItems: true,
    method: "courier",
    shipping: 0,
    total: 300000,
  },
  {
    goods: 300001,
    hasItems: true,
    method: "courier",
    shipping: 0,
    total: 300001,
  },
  {
    goods: 299999,
    hasItems: true,
    method: "pickup",
    shipping: 0,
    total: 299999,
  },
];

// Для каждой строки создаём отдельный тест
for (const row of cases) {
  test(`quote: goods=${row.goods}, hasItems=${row.hasItems}, method=${row.method}`, () => {
    const result = quote({
      goods: Money.fromKopecks(row.goods),
      hasItems: row.hasItems,
      method: row.method,
    });

    // Проверяем доставку и итоговую стоимость
    assert.equal(result.shipping.kopecks, row.shipping);
    assert.equal(result.total.kopecks, row.total);
  });
}
