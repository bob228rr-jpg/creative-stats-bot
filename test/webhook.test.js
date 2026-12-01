import assert from "node:assert/strict";
import test from "node:test";
import webhook from "../api/telegram.js";
import setup from "../api/setup.js";

for (const [name, handler] of Object.entries({ webhook, setup })) {
  test(`${name} is retired before processing any request`, async () => {
    const res = { setHeader() {}, end() {} };
    await handler(undefined, res);
    assert.equal(res.statusCode, 410);
  });
}
