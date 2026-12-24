import { readFileSync } from "node:fs";
import { Product } from "../shop/js/models/Product.js";
import { CartStore } from "../shop/js/store/CartStore.js";
import { promos } from "../shop/js/discounts/promos.js";
import { createDiscount } from "../shop/js/discounts/createDiscount.js";

export function makeStore() {
  // Читаем существующий JSON-каталог магазина
  const url = new URL("../shop/data/products.json", import.meta.url);
  const raw = JSON.parse(readFileSync(url, "utf8"));

  // Создаём экземпляры товаров
  const products = raw.map((item) => Product.fromJSON(item));

  // Создаём экземпляры скидок
  const discounts = promos.map(createDiscount);

  // Создаём независимое хранилище
  const store = new CartStore();

  // Загружаем товары и скидки
  store.setCatalog(products, discounts);

  return store;
}
