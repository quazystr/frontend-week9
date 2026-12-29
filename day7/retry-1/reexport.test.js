import { test } from "node:test";
import assert from "node:assert/strict";
import { Money } from "../../shop/js/models/Money.js";
import { Price } from "./prices.js";

test("Money и Price указывают на один конструктор", () => {
  const price = new Price(2990);

  assert.equal(Price, Money);
  assert.equal(price instanceof Money, true);
  assert.equal(price instanceof Price, true);
  assert.equal(price.kopecks, 2990);
});
