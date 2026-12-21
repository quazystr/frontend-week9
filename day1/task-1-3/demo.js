import { Money as Price } from "./models.js";
import { Money } from "../../shop/js/models/Money.js";

// Создаём экземпляр через псевдоним Price
const price = Price.fromKopecks(100);

// Проверяем, один ли это класс
console.log("Price === Money:", Price === Money);

// Проверяем сумму
console.log("Копейки:", price.kopecks);

// Проверяем принадлежность экземпляра классу
console.log("price instanceof Money:", price instanceof Money);
