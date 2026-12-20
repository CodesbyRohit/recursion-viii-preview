import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire("D:/Rohit Srivastava/Recursion-VIII-5I3-DragonRider/package.json");
const ts = require("typescript");

const src = fs.readFileSync("D:/Rohit Srivastava/Recursion-VIII-5I3-DragonRider/src/data/recursion-2027.ts", "utf8");
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod = { exports: {} };
new Function("exports", "module", js)(mod.exports, mod);
const {
  event,
  webLink,
  contactLink,
  escapeICS,
  buildICS,
  calendarHref,
  registrationView,
  validateEventConfig,
  validDates,
} = mod.exports;

// 1. webLink & contactLink security tests
assert.equal(webLink("https://example.com/register"), "https://example.com/register");
assert.equal(webLink("http://insecure.example.com"), undefined);
assert.equal(webLink("javascript:alert(1)"), undefined);
assert.equal(webLink("https://user:pass@evil.example.com"), undefined);
assert.equal(webLink("https://evil.example.com\\path"), undefined);
assert.equal(contactLink("mailto:codecell@rgit.ac.in"), "mailto:codecell@rgit.ac.in");
assert.equal(contactLink("mailto:bad"), undefined);
assert.equal(contactLink("https://rgit.ac.in/contact"), "https://rgit.ac.in/contact");

// 2. Date & RFC 5545 calendar escaping tests
assert.equal(validDates(["2027-03-05", "2027-03-06"]), true);
assert.equal(validDates(["2027-03-06", "2027-03-05"]), false);
assert.equal(validDates(["2027-02-30", "2027-03-01"]), false);
assert.equal(escapeICS("A, B; C\\D\nE"), "A\\, B\\; C\\\\D\\nE");
const ics = buildICS(event);
assert.ok(ics.includes("DTSTART;VALUE=DATE:20270305"));
assert.ok(ics.includes("DTEND;VALUE=DATE:20270307"));
assert.ok(ics.includes("LOCATION:RGIT\\, Mumbai"));
assert.ok(ics.includes("does not register your team"));
assert.ok(calendarHref(event).startsWith("data:text/calendar;charset=utf-8,"));

// 3. All 5 registrationView states + malformed URL fallback
assert.equal(registrationView({ status: "pending" }).status, "pending");
assert.equal(registrationView({ status: "pending" }).label, "Updates");
assert.equal(registrationView({ status: "pending" }).external, false);
assert.equal(registrationView({ status: "upcoming", opensAt: "2027-02-01T10:00:00+05:30" }).status, "upcoming");
assert.equal(registrationView({ status: "open", url: "https://unstop.com/demo" }).external, true);
assert.equal(registrationView({ status: "open", url: "http://insecure.invalid" }).status, "pending");
assert.equal(registrationView({ status: "waitlist", url: "https://unstop.com/wait" }).status, "waitlist");
assert.equal(registrationView({ status: "waitlist", url: "https://unstop.com/wait" }).external, true);
assert.equal(registrationView({ status: "closed" }).status, "closed");

// 4. validateEventConfig preview vs launch + prize conflict detection
const pv = validateEventConfig(event, "preview");
assert.equal(pv.ready, true);
assert.equal(pv.errors.length, 0);
const lv = validateEventConfig(event, "launch");
assert.equal(lv.ready, false);
assert.ok(lv.warnings.length >= 5);
const badPrize = { ...event, prize: { amountINR: 300000, status: "artwork", breakdown: [{ label: "1st", value: "₹1,00,000" }] } };
assert.ok(validateEventConfig(badPrize, "preview").errors.some((e) => e.includes("Conflicting prize state")));
const badCash = { ...event, prize: { amountINR: 300000, status: "confirmed", cashAmountINR: 500000 } };
assert.ok(validateEventConfig(badCash, "preview").errors.some((e) => e.includes("cash prize")));

console.log("ALL 24 REGISTRATION, CALENDAR, PRIZE & SECURITY ASSERTIONS PASSED!");
