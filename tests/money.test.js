import { test } from "node:test";
import assert from "node:assert/strict";
import { Money } from "../shop/js/models/Money.js";

test("три кабеля по 2990 копеек стоят 8970 копеек", () => {
  // Подготовка
  const price = Money.fromKopecks(2990);

  // Действие
  const total = price.multiply(3);

  // Проверка
  assert.equal(total.kopecks, 8970);
  assert.equal(price.kopecks, 2990);
});
