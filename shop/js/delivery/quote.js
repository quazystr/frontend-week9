import { Money } from "../models/Money.js";
import { ValidationError } from "../errors.js";

export function quote({ goods, hasItems, method }) {
  // Проверяем тип денежной суммы
  if (!(goods instanceof Money)) {
    throw new ValidationError("Ожидается экземпляр Money", "goods");
  }

  // Проверяем логическое значение
  if (typeof hasItems !== "boolean") {
    throw new ValidationError("Ожидается логическое значение", "hasItems");
  }

  // Проверяем допустимый способ получения
  if (method !== "pickup" && method !== "courier") {
    throw new ValidationError("Неизвестный способ получения", "method");
  }

  let shipping = Money.fromKopecks(0);

  if (hasItems && method === "courier" && goods.kopecks < 300000) {
    shipping = Money.fromKopecks(29900);
  }

  return {
    shipping,
    total: goods.add(shipping),
  };
}
