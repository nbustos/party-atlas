const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const { countries } = require("./data.js");
const details = require("./party-details.js");

test("20 countries in GDP order, each with a flag", () => {
  assert.strictEqual(countries.length, 20);
  countries.forEach((c, i) => {
    assert.ok(i === 0 || countries[i - 1].gdp >= c.gdp, c.name);
    assert.ok(fs.existsSync(`${__dirname}/flags/${c.code}.svg`), c.name);
  });
});

test("displayed parties have background and valid organisation links", () => {
  for (const c of countries) {
    if (c.noParties) continue;
    for (const p of c.parties.filter((row) => !/^(Other|Ind\.|Vacant|NI|Mixed)$/.test(row[1]))) {
      const entry = details[c.code]?.[p[1]];
      assert.ok(entry && typeof entry[0] === "string" && entry[0].trim(), `${c.name}: ${p[0]}`);
      for (const [label, address] of entry[1] || []) {
        assert.ok(label.trim(), `${c.name}: ${p[0]}`);
        assert.ok(["https:", "http:"].includes(new URL(address).protocol), `${c.name}: ${p[0]}`);
      }
    }
  }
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
