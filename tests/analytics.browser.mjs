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
async function intercept(req) {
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
    // Local collector includes any implicit config view and survives frame replacement.
    return req.respond({ contentType: "application/javascript", body: `
      const log = parent.collected ??= [];
      function collect([kind, name, fields]) {
        if (kind === "config" && fields.send_page_view !== false) log.push(location.pathname);
        if (kind === "event" && name === "page_view") log.push(fields.page_location);
      }
      dataLayer.forEach(collect);
      dataLayer.push = function (command) {
        collect(command);
        return Array.prototype.push.call(this, command);
      };
      document.cookie="_ga=mock; path=/";
      document.cookie="_ga_TEST123456=mock; path=/";
    ` });
  }
  return req.abort();
}
await page.setRequestInterception(true);
page.on("request", intercept);
const go = () => page.goto(url, { waitUntil: "networkidle2" });
const click = (selector) => page.$eval(selector, el => el.click());
const events = () => page.evaluate(() => Array.from(document.querySelector("iframe[hidden]").contentWindow.dataLayer, a => [...a]));
const waitTag = () => page.waitForFunction(() => document.cookie.includes("_ga=mock"));
const views = (tab = page) => tab.evaluate(() => window.collected ?? []);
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
  await page.setViewport({ width: 375, height: 812 });
  for (const [path, slug] of [
    ["/services/shopify-store-development", "shopify-store-development"],
    ["/shopify-developer-noida", "shopify-store-development"],
    ["/wordpress-developer-noida", "website-development"],
  ]) {
    await page.goto(origin + path, { waitUntil: "networkidle2" });
    const quote = 'main a[href="/contact?service=' + slug + '"]';
    await page.waitForSelector(quote);
    assert.ok(await page.$eval(quote, a => {
      const r = a.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= innerHeight && a.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
    }), path);
    await page.click(quote);
    await page.waitForSelector('[role="radiogroup"][aria-label="Service"] [aria-checked="true"]');
    assert.equal(new URL(page.url()).searchParams.get("service"), slug);
  }
  console.log("Mobile quote visibility and service preselection passed");
  await page.setViewport({ width: 1440, height: 568 });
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
  assert.deepEqual(await views(), [origin + "/contact"]);
  for (const [, , fields] of commands.slice(2)) {
    assert.equal(fields.campaign_source, "linkedin");
    assert.equal(fields.campaign_medium, "social");
    assert.equal(fields.page_title, "/contact");
    assert.equal(fields.page_location, origin + "/contact");
  }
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
  assert.deepEqual(await views(), [origin + "/contact", origin + "/about"]);
  assert.equal((await events()).at(-1)[2].campaign_source, "linkedin");
  await page.reload({ waitUntil: "networkidle2" });
  await waitTag();
  assert.deepEqual(await views(), [origin + "/about"]);

  const googleOrigin = "https://www.google.com/";
  for (const [query, source, medium, referer = "https://example.org/secret"] of [
    ["", "google", "referral", googleOrigin],
    ["", "linkedin", "social", "https://www.linkedin.com/"],
    ["", undefined, undefined, "https://www.google.com.example.org/"],
    ["", undefined, undefined, "http://www.google.com/"],
    ["ref=linkedin", undefined, undefined, googleOrigin],
    ["ref=linkedin&msclkid=secret"], ["ref=instagram&fbclid=secret"], ["ref=linkedin&GCLID=secret"],
    ["utm_source=linkedin&utm_medium=social&wbraid=secret"],
    ["ref=linkedin&Ref=instagram"], ["ref=linkedin&utm_medium=cpc"],
    ["gclid=secret", undefined, undefined, googleOrigin],
    ["utm_medium=paid", undefined, undefined, googleOrigin],
    ["utm_source=instagram&utm_medium=social&utm_campaign=secret", "instagram", "social"],
    ["ref=email-outreach", "email-outreach", "email"],
    ["ref=google-business", "google-business", "referral"],
    ["ref=linkedin&ref=instagram"], ["ref=linkedin&utm_source=instagram&utm_medium=social"],
    ["utm_source=linkedin&utm_medium=secret"], ["ref=secret%40example.org"], [""],
  ]) {
    await page.goto(origin + "/contact?" + query, { waitUntil: "networkidle2", referer });
    await waitTag();
    assert.deepEqual(await views(), [origin + "/contact"]);
    const log = await events();
    assert.doesNotMatch(JSON.stringify(log), /secret|example.org|analytics-frame|[?]/);
    for (const [, , fields] of log.slice(2)) {
      assert.equal(fields.campaign_source, source);
      assert.equal(fields.campaign_medium, medium);
      assert.equal(fields.page_referrer, "");
    }
  }
  console.log("Single views on acceptance, SPA navigation, refresh and sanitized campaign cases passed");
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
    const request = (await sent).request();
    const body = JSON.parse(request.postData());
    assert.equal(typeof body.tooFast, "boolean");
    assert.ok(!("startedAt" in body));
    await page.waitForSelector(count ? "main [role=status]" : "main [role=alert]");
    if (!count) assert.equal(await page.$eval("#message", field => field.value), "secret");
    await page.waitForFunction(() => !document.querySelector('form button:disabled'));
    const log = await events();
    assert.equal(log.filter(a => a[1] === "devoprince_confirmed_lead").length, count);
    assert.equal(log.filter(a => a[1] === "generate_lead").length, 0);
    assert.deepEqual(await views(), [origin + "/contact"]);
    assert.doesNotMatch(JSON.stringify(log), /secret/);
  }
  await click(prefs);
  await page.click(panel + " button:first-child");
  assert.equal(await page.$('iframe[src="/analytics-frame.html"]'), null);
  assert.ok(!(await page.cookies()).some(c => c.name.startsWith("_ga")));
  // A new tag instance on the same page must not create another navigation.
  await click(prefs);
  await page.click(panel + " button:last-child");
  await waitTag();
  assert.equal((await events()).filter(a => a[1] === "page_view").length, 0, "same-page reaccept");
  await click(prefs);
  await page.click(panel + " button:first-child");
  assert.deepEqual(await views(), [origin + "/contact"]);
  const other = await browser.newPage();
  await other.setRequestInterception(true);
  other.on("request", intercept);
  await other.goto(origin + "/about", { waitUntil: "networkidle2" });
  assert.deepEqual(await views(other), []);
  await other.$eval(prefs, el => el.click());
  await other.waitForSelector(panel);
  await other.click(panel + " button:last-child");
  await page.waitForFunction(() => document.querySelector("iframe[hidden]")?.contentWindow.dataLayer, { polling: 100 });
  await other.waitForFunction(() => window.collected?.length === 1);
  assert.deepEqual(await views(other), [origin + "/about"]);
  assert.deepEqual(await views(), [origin + "/contact"]);
  await other.$eval(prefs, el => el.click());
  await other.waitForSelector(panel);
  await other.click(panel + " button:first-child");
  await page.waitForSelector("iframe[hidden]", { hidden: true });
  await other.close();
  assert.ok(!(await page.cookies()).some(c => c.name.startsWith("_ga")));
  console.log("Lead isolation, same-page reaccept and cross-tab consent passed");
  const before = google.length;
  await go();
  assert.equal(google.length, before);

  async function navigate(path) {
    await click('footer a[href="' + path + '"]');
    await page.waitForFunction(expected => location.pathname === expected, {}, path);
    await page.waitForNetworkIdle();
  }
  async function choose(button) {
    await click(prefs);
    await page.waitForSelector(panel);
    await page.click(panel + " button:" + button + "-child");
  }
  // The only tagged URL is the landing page. No SPA navigation before consent is reported.
  await navigate("/about");
  assert.equal(google.length, before);
  await choose("last");
  await waitTag();
  assert.deepEqual(await views(), [origin + "/about"]);
  assert.equal((await events()).at(-1)[2].campaign_source, "linkedin");
  assert.doesNotMatch(JSON.stringify(await events()), /secret|private|[?]/);
  await choose("first");
  const afterWithdrawal = google.length;
  await navigate("/contact");
  await navigate("/about");
  assert.equal(google.length, afterWithdrawal);
  assert.deepEqual(await views(), [origin + "/about"]);
  await choose("last");
  await waitTag();
  assert.deepEqual(await views(), [origin + "/about", origin + "/about"]);
  assert.equal((await events()).at(-1)[2].campaign_source, "linkedin");
  console.log("Delayed consent and declined A-B-A with reacceptance passed");
}
try { await check(); console.log("Browser checks passed"); }
finally { await browser.close(); }
