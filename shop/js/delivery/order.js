import { quote } from "./quote.js";

export function getOrder(store, method) {
  // Получаем суммы из корзины
  const { subtotal, discount, payable: goods } = store.totals;

  // Получаем список позиций
  const { items } = store.snapshot.cart;

  // Рассчитываем доставку
  const { shipping, total } = quote({
    goods,
    hasItems: items.length > 0,
    method,
  });

  // Возвращаем полный расчёт заказа
  return {
    subtotal,
    discount,
    goods,
    shipping,
    total,
  };
}
