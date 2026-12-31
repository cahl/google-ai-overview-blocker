const test = require("node:test");
const assert = require("node:assert/strict");
const { isGoogleSearchHost, addExclusion } = require("../background.js");

test("recognizes supported Google domains and subdomains", () => {
  assert.equal(isGoogleSearchHost("google.com"), true);
  assert.equal(isGoogleSearchHost("www.google.se"), true);
  assert.equal(isGoogleSearchHost("www.google.co.uk"), true);
  assert.equal(isGoogleSearchHost("google.com.br"), true);
});
test("rejects lookalike and unsupported domains", () => {
  assert.equal(isGoogleSearchHost("google.example.test"), false);
  assert.equal(isGoogleSearchHost("google.com.evil.test"), false);
  assert.equal(isGoogleSearchHost("notgoogle.com"), false);
  assert.equal(isGoogleSearchHost("google.example"), false);
});
test("adds -ai to Google search query", () => {
  const result = addExclusion({url:"https://www.google.se/search?q=weather"});
  assert.equal(new URL(result.redirectUrl).searchParams.get("q"),"weather -ai");
});
test("does not add -ai twice", () => {
  assert.deepEqual(addExclusion({url:"https://www.google.com/search?q=weather%20-ai"}),{});
});
test("leaves non-search pages and other sites unchanged", () => {
  assert.deepEqual(addExclusion({url:"https://www.google.com/maps?q=weather"}),{});
  assert.deepEqual(addExclusion({url:"https://example.com/search?q=weather"}),{});
});
test("ignores empty searches and unsupported Google domains", () => {
  assert.deepEqual(addExclusion({url:"https://www.google.example/search?q=weather"}),{});
  assert.deepEqual(addExclusion({url:"https://www.google.com/search?q="}),{});
});
