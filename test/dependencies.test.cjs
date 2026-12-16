const assert = require('node:assert/strict');
const test = require('node:test');

test('CommonJS loads the browser and HTTP dependencies', async () => {
  assert.equal(typeof require('puppeteer').launch, 'function');
  assert.equal(typeof require('puppeteer-extra').launch, 'function');
  assert.equal(typeof require('axios').get, 'function');
  assert.equal(typeof (await require("puppeteer").executablePath()), "string");
});
