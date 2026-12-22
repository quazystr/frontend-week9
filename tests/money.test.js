import { test } from "node:test";
import assert from "node:assert/strict";
import { Money } from "../shop/js/models/Money.js";

test("три кабеля по 2990 копеек стоят 8970 копеек", () => {
  const price = Money.fromKopecks(2990);
  const total = price.multiply(3);

  assert.equal(total.kopecks, 8970);
  assert.equal(price.kopecks, 2990);
});

test("15 процентов от 8970 копеек округляются до 1346", () => {
  const price = Money.fromKopecks(8970);
  const discount = price.percent(15);

  assert.equal(discount.kopecks, 1346);
});

test("вычитание большей суммы даёт 0 копеек", () => {
  const price = Money.fromKopecks(100);
  const discount = Money.fromKopecks(200);
  const total = price.subtract(discount);

  assert.equal(total.kopecks, 0);
});

test("независимые экземпляры Money с одинаковой суммой равны по значению", () => {
  const first = Money.fromKopecks(100);
  const second = Money.fromKopecks(100);

  assert.equal(first === second, false);
  assert.equal(first.equals(second), true);
});

test("умножение на дробное количество вызывает RangeError", () => {
  const price = Money.fromKopecks(2990);

  // Проверяем тип исключения
  assert.throws(() => price.multiply(1.5), RangeError);

  // Проверяем сохранение исходной суммы
  assert.equal(price.kopecks, 2990);
});

test("сложение с обычным числом вызывает TypeError", () => {
  const price = Money.fromKopecks(2990);

  // Метод add ожидает экземпляр Money
  assert.throws(() => price.add(100), TypeError);

  // Проверяем сохранение исходной суммы
  assert.equal(price.kopecks, 2990);
});
