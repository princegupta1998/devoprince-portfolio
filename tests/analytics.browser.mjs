// Start the production build on 127.0.0.1:3478 with NEXT_PUBLIC_GA_MEASUREMENT_ID=G-TEST123456
// Run with node tests/analytics.browser.mjs (add --disabled for absent/invalid ID builds).
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const local = "http://127.0.0.1:3478";
const origin = "https://devoprince.com";
const preview = "https://preview.example.org";
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_BIN || "/usr/bin/chromium",
  args: ["--host-resolver-rules=MAP * ~NOTFOUND", "--no-proxy-server",
    ...(process.env.CI_SANDBOX === "1" ? ["--no-sandbox"] : [])],
});
const page = await browser.newPage();
const google = [];
const url = origin + "/contact?ref=linkedin&private=secret";
const panel = "#analytics-choice";
const prefs = '[aria-controls="analytics-choice"]';
let response = { ok: true };
let status = 200;
await page.setRequestInterception(true);
page.on("request", async (req) => {
  const dest = new URL(req.url());
  if (dest.pathname === "/api/contact") return req.respond({ status, contentType: "application/json", body: JSON.stringify(response) });
  // Serve canonical and preview origins exclusively from loopback, never the live site.
  if ([origin, preview].includes(dest.origin) && req.method() === "GET") {
    const res = await fetch(local + dest.pathname + dest.search, {
      redirect: "manual", headers: { ...req.headers(), "accept-encoding": "identity" },
    });
    const headers = Object.fromEntries(res.headers);
    delete headers["transfer-encoding"];
    return req.respond({ status: res.status, headers, body: Buffer.from(await res.arrayBuffer()) });
  }
  if (/google-analytics|googletagmanager/.test(dest.hostname)) {
    google.push(req.url());
    assert.ok(!req.headers().referer);
    return req.respond({ contentType: "application/javascript", body: 'document.cookie="_ga=mock; path=/";document.cookie="_ga_TEST123456=mock; path=/";' });
  }
  return req.abort();
});
const go = () => page.goto(url, { waitUntil: "networkidle2" });
const click = (selector) => page.$eval(selector, el => el.click());
const events = () => page.evaluate(() => Array.from(document.querySelector("iframe[hidden]").contentWindow.dataLayer, a => [...a]));
const waitTag = () => page.waitForFunction(() => document.cookie.includes("_ga=mock"));
async function check() {
  await page.setViewport({ width: 320, height: 568 });
  await page.goto(preview + "/contact", { waitUntil: "networkidle2" });
  await page.evaluate(() => localStorage.setItem("dp-ga-choice", "yes"));
  await page.reload({ waitUntil: "networkidle2" });
  assert.equal(await page.$(prefs), null);
  assert.equal(await page.$("iframe[hidden]"), null);
  assert.equal(google.length, 0);
  await go();
  assert.equal(google.length, 0);
  assert.ok(!(await page.cookies()).some(c => c.name.startsWith("_ga")));
  assert.equal(await page.$('iframe[src="/analytics-frame.html"]'), null);
  assert.ok(await page.$("form"));
  if (process.argv.includes("--disabled")) {
    assert.equal(await page.$(prefs), null);
    return;
  }
  await page.waitForSelector(panel);
  for (const width of [320, 1440]) {
    await page.setViewport({ width, height: 568 });
    assert.ok(await page.$$eval("#analytics-choice button", buttons => buttons.length === 2 && buttons.every(b => {
      const r = b.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.height >= 44 &&
        document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b;
    })));
  }
  await page.click(panel + " button:first-child");
  await go();
  assert.equal(await page.$(panel), null);
  assert.equal(google.length, 0);
  assert.ok(!(await page.cookies()).some(c => c.name.startsWith("_ga")));
  await click(prefs);
  await page.click(panel + " button:last-child");
  await waitTag();
  assert.deepEqual(google, ["https://www.googletagmanager.com/gtag/js?id=G-TEST123456"]);
  const commands = await events();
  assert.deepEqual(commands[0][2], { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  for (const flag of ["send_page_view", "allow_google_signals", "allow_ad_personalization_signals", "allow_enhanced_conversions"]) {
    assert.equal(commands[2][2][flag], false);
  }
  assert.equal(commands[3][2].page_referrer, "");
  assert.doesNotMatch(JSON.stringify(commands), /user_id|client_id|secret|private/);
  assert.equal(commands[3][2].campaign_category, "linkedin");
  assert.equal(commands[3][2].page_location, "https://devoprince.com/contact");
  await page.evaluate(() => {
    for (const href of ["mailto:secret@example.org", "tel:123456789", "https://wa.me/123456789?text=secret"]) {
      const a = document.createElement("a");
      a.href = href;
      a.onclick = e => e.preventDefault();
      document.body.append(a);
      a.click();
      a.remove();
    }
  });
  assert.deepEqual((await events()).slice(4).map(a => a[2].channel), ["email", "phone", "whatsapp"]);
  assert.doesNotMatch(JSON.stringify(await events()), /secret|123456789|mailto|wa\.me/);
  await click('footer a[href="/about"]');
  await page.waitForFunction(() => location.pathname === "/about");
  await page.waitForFunction(() => document.querySelector("iframe[hidden]")?.contentWindow.dataLayer?.at(-1)[2].page_title === "/about");
  assert.equal((await events()).filter(a => a[1] === "page_view").length, 2);
  for (const [code, payload, count] of [[200,{ok:true},0],[200,{ok:true,accepted:false},0],[501,{ok:false},0],[502,{ok:false},0],[422,{ok:false},0],[200,{ok:true,accepted:true},1]]) {
    status = code;
    response = payload;
    await go();
    await waitTag();
    await page.type("#name", "secret");
    await page.type("#email", "secret@example.org");
    await page.type("#message", "secret");
    const sent = page.waitForResponse(r => r.url().endsWith("/api/contact"));
    await click('form button[type="submit"]');
    await sent;
    await page.waitForFunction(() => !document.querySelector('form button:disabled'));
    const log = await events();
    assert.equal(log.filter(a => a[1] === "generate_lead").length, count);
    assert.doesNotMatch(JSON.stringify(log), /secret/);
  }
  await click(prefs);
  await page.click(panel + " button:first-child");
  assert.equal(await page.$('iframe[src="/analytics-frame.html"]'), null);
  assert.ok(!(await page.cookies()).some(c => c.name.startsWith("_ga")));
  const before = google.length;
  await go();
  assert.equal(google.length, before);
}
try { await check(); console.log("Browser checks passed"); }
finally { await browser.close(); }
