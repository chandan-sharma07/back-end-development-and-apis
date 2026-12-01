const assert = require("node:assert/strict");
const check = require("./index");

assert.strictEqual(check.isPrime(7), true);
assert.strictEqual(check.isPrime(10), false);

console.log("All tests passed!");
