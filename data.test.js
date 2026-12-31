const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const { countries } = require("./data.js");

test("20 countries in GDP order, each with a flag", () => {
  assert.strictEqual(countries.length, 20);
  countries.forEach((c, i) => {
    assert.ok(i === 0 || countries[i - 1].gdp >= c.gdp, c.name);
    assert.ok(fs.existsSync(`${__dirname}/flags/${c.code}.svg`), c.name);
  });
});

test("seats add up to the chamber size and rows are well formed", () => {
  for (const c of countries) {
    assert.strictEqual(c.parties.reduce((n, p) => n + (p[2] ?? 0), 0), c.total, c.name);
    for (const p of c.parties) {
      assert.strictEqual(p.length, 9, `${c.name}: ${p[0]}`);
      assert.match(p[3], /^[gson]$/, p[0]);
      assert.ok(p[4] === null || (Number.isInteger(p[4]) && Math.abs(p[4]) <= 3), p[0]);
      assert.match(p[7], /^#[0-9a-f]{6}$/, p[0]);
    }
  }
});
