import { Money } from "../../shop/js/models/Money.js";

const price = Money.fromKopecks(100);

// Получаем цепочку прототипов
const prototype = Object.getPrototypeOf(price);
const parentPrototype = Object.getPrototypeOf(prototype);

// 1. Статический метод
console.log("1. Money.fromKopecks");
console.log(Object.hasOwn(Money, "fromKopecks"));

// 2. Метод экземпляра
console.log("2. price.format");
console.log(Object.hasOwn(price, "format"));
console.log(Object.hasOwn(prototype, "format"));

// 3. Геттер
console.log("3. price.kopecks");
console.log(Object.hasOwn(price, "kopecks"));
console.log(Object.hasOwn(prototype, "kopecks"));

// Получаем дескриптор геттера
const descriptor = Object.getOwnPropertyDescriptor(prototype, "kopecks");

console.log(descriptor);

// 4. Унаследованный метод
console.log("4. price.toString");
console.log(Object.hasOwn(price, "toString"));
console.log(Object.hasOwn(prototype, "toString"));
console.log(Object.hasOwn(parentPrototype, "toString"));

// 5. Отсутствующее свойство
console.log("5. price.stock");
console.log(Object.hasOwn(price, "stock"));
console.log(Object.hasOwn(prototype, "stock"));
console.log(Object.hasOwn(parentPrototype, "stock"));
console.log(price.stock);

// Проверяем цепочку прототипов
console.log("6. Цепочка прототипов");
console.log(prototype === Money.prototype);
console.log(parentPrototype === Object.prototype);
console.log(Object.getPrototypeOf(parentPrototype) === null);
