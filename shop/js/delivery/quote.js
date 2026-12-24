import { Money } from "../models/Money.js";

export function quote({ goods, hasItems, method }) {
  // По умолчанию доставка бесплатная
  let shipping = Money.fromKopecks(0);

  // Проверяем условия платной доставки
  if (hasItems && method === "courier" && goods.kopecks < 300000) {
    shipping = Money.fromKopecks(29900);
  }

  return {
    shipping,
    total: goods.add(shipping),
  };
}
