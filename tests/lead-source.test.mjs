// Run with Node 24: node --test tests/lead-source.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { sourceFromSearch } from "../src/lib/leadSource.ts";

// Resolve the two imports normally handled by Next's bundler.
const hooks = registerHooks({
  resolve(id, context, next) {
    if (id === "@/lib/leadSource") id = new URL("../src/lib/leadSource.ts", import.meta.url).href;
    if (id === "next/server") id = "next/server.js";
    return next(id, context);
  },
});
const { POST } = await import("../src/app/api/contact/route.ts");
hooks.deregister();

test("only a single known ref is eligible", () => {
  for (const tag of ["linkedin", "instagram", "google-business", "email-outreach"]) {
    assert.equal(sourceFromSearch("?other=ignored&ref=" + tag), tag);
  }
  for (const query of ["", "?ref=linkedin&ref=email", "?ref=a%40example.org", "?ref=instagram%0A"]) {
    assert.equal(sourceFromSearch(query), undefined);
  }
});

test("only accepted owner mail carries attribution", async (t) => {
  process.env.RESEND_API_KEY = "mock";
  process.env.RESEND_FROM = "mock@example.org";
  process.env.CONTACT_TO_EMAIL = "owner@example.org";
  const accepted = [];
  let fail = false;
  let missingReceipt = false;
  const provider = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    if (fail) return new Response("", { status: 503 });
    if (missingReceipt) return Response.json({});
    accepted.push(JSON.parse(options.body));
    return Response.json({ id: "mock" });
  });
  const submit = (fields, ip = "local") => POST(new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-forwarded-for": ip },
    body: JSON.stringify({ name: "Test", email: "test@example.org", message: "Test", source: "linkedin", ...fields }),
  }));

  for (const bot of [{ botcheck: "1" }, { startedAt: Date.now() }, { tooFast: true }]) {
    assert.deepEqual(await (await submit(bot)).json(), { ok: true });
  }
  assert.equal((await submit({ email: "invalid" })).status, 422);
  assert.equal(provider.mock.callCount(), 0);

  assert.deepEqual(await (await submit({})).json(), { ok: true, accepted: true });
  assert.deepEqual(accepted[0].to, ["owner@example.org"]);
  assert.deepEqual(accepted[1].to, ["test@example.org"]);
  assert.match(accepted[0].text, /^source: linkedin$/m);
  assert.match(accepted[0].html, />linkedin</);
  assert.doesNotMatch(JSON.stringify(accepted[1]), /linkedin/);

  for (const source of ["https://example.org/private", ["linkedin"]]) {
    assert.equal((await submit({ source })).status, 200);
    assert.doesNotMatch(JSON.stringify(accepted.at(-2)), /private|linkedin|source:|>Source</);
  }
  assert.equal(accepted.length, 6);
  missingReceipt = true;
  const missing = await submit({}, "other");
  assert.equal(missing.status, 502);
  assert.deepEqual(await missing.json(), { ok: false, error: "send_failed" });
  assert.equal(provider.mock.callCount(), 7, "missing receipt must not trigger an auto-reply");
  missingReceipt = false;
  fail = true;
  t.mock.method(console, "error", () => {});
  assert.equal((await submit({})).status, 502);
  assert.equal(accepted.length, 6);
  delete process.env.RESEND_API_KEY;
  assert.equal((await submit({})).status, 501);
  assert.equal(provider.mock.callCount(), 8);
});
