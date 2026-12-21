import { Money } from "../../shop/js/models/Money.js";

console.log("Модуль начал выполняться");

const price = Money.fromKopecks(100);

console.log(price.format());
