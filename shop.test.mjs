import test from "node:test"; import assert from "node:assert/strict";
import { total, day, candles, clean } from "./src/shop.js";
const when = (n) => day(total({ hvoia: n }).sendAt);
test("одна посилка щоп'ятниці, 20 свічок на тиждень", () => { assert.deepEqual([19, 20, 21, 30, 40, 41].map(when), ["8 січня", "8 січня", "15 січня", "15 січня", "15 січня", "22 січня"]); });
test("доставка 80, від 1200 безкоштовно", () => { assert.equal(total({ hvoia: 2 }).pay, 920); assert.equal(total({ tysha: 3 }).pay, 1250); assert.equal(total({ hvoia: 2, tysha: 1 }).pay, 1230); assert.equal(total({ hvoia: 3 }).pay, 1260); assert.equal(total({}).pay, 0); });
test("рівно на межі та поруч", () => { assert.equal(total({ tysha: 3 }).delivery, 80); assert.equal(total({ tysha: 3, hvoia: 1 }).delivery, 0); });
test("зіпсований кошик не ламає суму", () => { assert.deepEqual(clean({ hvoia: "2", med: -4, doshch: "abc", tysha: 1e9, чуже: 3 }), { hvoia: 2, tysha: 99 }); assert.deepEqual(clean(null), {}); });
test("слова", () => assert.deepEqual([1, 2, 5, 21].map(candles), ["1 свічка", "2 свічки", "5 свічок", "21 свічка"]));
