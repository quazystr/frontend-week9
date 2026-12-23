import { test } from "node:test";
import assert from "node:assert/strict";
import { Cart } from "../shop/js/models/Cart.js";

const product = {
  id: "cable",
  priceKopecks: 2990,
  stock: 10,
};

// Создаём новую корзину для каждого теста
function makeCart() {
  const cart = new Cart();

  cart.add(product);

  return cart;
}

test("изменение результата getItems не изменяет корзину", () => {
  const cart = makeCart();
  const items = cart.getItems();

  items[0].quantity = 5;

  items.push({
    id: "mouse",
    priceKopecks: 150000,
    stock: 5,
    quantity: 1,
  });

  assert.deepEqual(cart.getItems(), [
    {
      id: "cable",
      priceKopecks: 2990,
      stock: 10,
      quantity: 1,
    },
  ]);
});

test("очистка корзины удаляет все позиции", () => {
  const cart = makeCart();

  cart.clear();

  assert.deepEqual(cart.getItems(), []);
});

test("повторное добавление увеличивает количество до 2", () => {
  const cart = makeCart();

  cart.add(product);

  assert.deepEqual(cart.getItems(), [
    {
      id: "cable",
      priceKopecks: 2990,
      stock: 10,
      quantity: 2,
    },
  ]);
});
