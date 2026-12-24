import { test } from "node:test";
import assert from "node:assert/strict";
import { Money } from "../shop/js/models/Money.js";
import { quote } from "../shop/js/delivery/quote.js";

test("курьер при стоимости 299999 копеек стоит 29900 копеек", () => {
  const goods = Money.fromKopecks(299999);

  const result = quote({
    goods,
    hasItems: true,
    method: "courier",
  });

  assert.equal(result.shipping.kopecks, 29900);
  assert.equal(result.total.kopecks, 329899);
});
