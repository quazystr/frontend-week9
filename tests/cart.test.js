import { test } from "node:test";
import assert from "node:assert/strict";
import { Cart } from "../shop/js/models/Cart.js";

test("изменение результата getItems не изменяет корзину", () => {
  const cart = new Cart();

  // Добавляем исходный товар
  cart.add({
    id: "cable",
    priceKopecks: 2990,
    stock: 10,
  });

  // Получаем копию содержимого корзины
  const items = cart.getItems();

  // Изменяем полученную позицию
  items[0].quantity = 5;

  // Добавляем посторонний товар
  items.push({
    id: "mouse",
    priceKopecks: 150000,
    stock: 5,
    quantity: 1,
  });

  // Проверяем фактическое состояние корзины
  assert.deepEqual(cart.getItems(), [
    {
      id: "cable",
      priceKopecks: 2990,
      stock: 10,
      quantity: 1,
    },
  ]);
});
