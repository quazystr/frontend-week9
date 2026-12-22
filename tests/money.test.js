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

test("15 процентов от 8970 копеек округляются до 1346", () => {
  const price = Money.fromKopecks(8970);

  // Вычисляем процент от суммы
  const discount = price.percent(15);

  assert.equal(discount.kopecks, 1346);
});

test("вычитание большей суммы даёт 0 копеек", () => {
  const price = Money.fromKopecks(100);
  const discount = Money.fromKopecks(200);

  // Проверяем нижнюю границу суммы
  const total = price.subtract(discount);

  assert.equal(total.kopecks, 0);
});

test("независимые экземпляры Money с одинаковой суммой равны по значению", () => {
  const first = Money.fromKopecks(100);
  const second = Money.fromKopecks(100);

  // Сравниваем ссылки на объекты
  assert.equal(first === second, false);

  // Сравниваем денежные значения
  assert.equal(first.equals(second), true);
});
