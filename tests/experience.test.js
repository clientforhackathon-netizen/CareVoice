const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

test("first-use screen presents all eight languages before the role picker", () => {
  const html = read("index.html");
  const languageScreen = html.indexOf("id=\"languagePrompt\"");
  const roleScreen = html.indexOf("id=\"rolePrompt\"");
  assert.ok(languageScreen >= 0 && roleScreen > languageScreen);
  for (const locale of ["en-IN", "ta-IN", "hi-IN", "te-IN", "kn-IN", "ml-IN", "bn-IN", "mr-IN"]) {
    assert.match(html, new RegExp(`<option value=\"${locale}\">`));
  }
  for (const script of ["தமிழ்", "हिन्दी", "తెలుగు", "ಕನ್ನಡ", "മലയാളം", "বাংলা", "मराठी"]) assert.ok(html.includes(script));
});

test("role choices, saved-preference settings, and clear demo access warning are present", () => {
  const html = read("index.html");
  const app = read("app.js");
  assert.match(html, /data-role="patient"/);
  assert.match(html, /data-role="clinic"/);
  assert.match(html, /id="settingsButton"/);
  assert.match(html, /id="changeRole"/);
  assert.match(app, /carevoice_role_v1/);
  assert.match(app, /carevoice_help_language_v1/);
  assert.match(html, /Clinic access is protected by staff sign-in/);
});

test("mobile viewport, touch-sized controls, install manifest, and offline app shell exist", () => {
  const html = read("index.html");
  const css = read("styles.css");
  const manifest = JSON.parse(read("manifest.webmanifest"));
  const worker = read("sw.js");
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1"/);
  assert.match(css, /@media \(max-width: 600px\)/);
  assert.match(css, /\.button\s*\{\s*min-height: 44px/s);
  assert.equal(manifest.display, "standalone");
  for (const size of ["192x192", "512x512"]) {
    const icon = manifest.icons.find((entry) => entry.sizes === size);
    assert.ok(icon);
    assert.ok(fs.existsSync(path.join(root, icon.src.replace(/^\//, ""))));
  }
  assert.match(worker, /addAll\(APP_SHELL\)/);
  assert.match(read("app.js"), /serviceWorker\.register\("\.\/sw\.js"\)/);
});
