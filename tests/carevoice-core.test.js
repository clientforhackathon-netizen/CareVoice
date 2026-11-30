const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../carevoice-core.js");

test("reminder is scheduled exactly 24 hours before the appointment instant", () => {
  const appointment = "2026-11-29T04:30:00.000Z";
  assert.equal(core.reminderAt({ when: appointment }), Date.parse(appointment) - 24 * 60 * 60 * 1000);
});

test("a saved appointment instant stays fixed when the device time zone changes", () => {
  const appointment = "2026-11-29T04:30:00.000Z";
  const record = { when: appointment, reminderAt: "2026-11-28T04:30:00.000Z" };
  const before = core.reminderAt(record);
  process.env.TZ = "Asia/Kolkata";
  assert.equal(core.reminderAt(record), before);
  process.env.TZ = "UTC";
  assert.equal(core.reminderAt(record), before);
});

test("alarm waits until its 24-hour reminder time", () => {
  const appointment = Date.parse("2026-11-29T10:00:00Z");
  const record = { when: new Date(appointment).toISOString(), status: "scheduled" };
  assert.equal(core.inspectAlarm(record, appointment - 24 * 60 * 60 * 1000 - 1).action, "wait");
  assert.equal(core.inspectAlarm(record, appointment - 24 * 60 * 60 * 1000).action, "ring");
});

test("a suspended or reopened app resumes only the remaining part of the 10-minute alarm", () => {
  const startedAt = Date.parse("2026-11-28T10:00:00Z");
  const record = { when: new Date(startedAt + core.DAY_MS).toISOString(), status: "ringing", alarmStartedAt: new Date(startedAt).toISOString() };
  assert.equal(core.inspectAlarm(record, startedAt + 5 * 60 * 1000).remainingMs, 5 * 60 * 1000);
  assert.equal(core.inspectAlarm(record, startedAt + 9 * 60 * 1000).remainingMs, 60 * 1000);
});

test("an alarm overdue by 10 minutes is recovered as missed after app restart", () => {
  const startedAt = Date.parse("2026-11-28T10:00:00Z");
  const record = { when: new Date(startedAt + core.DAY_MS).toISOString(), status: "ringing", alarmStartedAt: new Date(startedAt).toISOString() };
  assert.deepEqual(core.inspectAlarm(record, startedAt + 10 * 60 * 1000), {
    action: "missed", startedAt, missedAt: startedAt + 10 * 60 * 1000,
  });
});

test("acknowledged reminders never become no-response alerts", () => {
  assert.equal(core.inspectAlarm({ status: "acknowledged" }, Date.now()).action, "done");
});

test("patient response stops a ringing reminder and records acknowledgement", () => {
  const record = { status: "ringing" };
  assert.equal(core.acknowledge(record, "2026-11-28T10:05:00.000Z"), true);
  assert.equal(record.status, "acknowledged");
  assert.equal(record.acknowledgedAt, "2026-11-28T10:05:00.000Z");
  assert.equal(core.acknowledge(record), false);
});

test("no-response flow is blocked before ten minutes and recorded at the deadline", () => {
  const startedAt = Date.parse("2026-11-28T10:00:00Z");
  const record = { when: new Date(startedAt + core.DAY_MS).toISOString(), status: "ringing", alarmStartedAt: new Date(startedAt).toISOString() };
  assert.equal(core.markNoResponse(record, startedAt + 9 * 60 * 1000), false);
  assert.equal(core.markNoResponse(record, startedAt + 10 * 60 * 1000), true);
  assert.equal(record.status, "missed");
  assert.equal(record.missedAt, new Date(startedAt + 10 * 60 * 1000).toISOString());
  assert.equal(core.markNoResponse(record, startedAt + 11 * 60 * 1000), false);
});

test("clinic no-response notification is claimed once per reminder", () => {
  const record = { status: "missed" };
  assert.equal(core.claimNoResponseNotification(record, "2026-11-28T10:10:00.000Z"), true);
  assert.equal(core.claimNoResponseNotification(record, "2026-11-28T10:11:00.000Z"), false);
  assert.equal(record.followupNotifiedAt, "2026-11-28T10:10:00.000Z");
});

test("speech voice selection requires a voice matching the selected locale", () => {
  const locales = ["en-IN", "hi-IN", "ta-IN", "te-IN", "kn-IN", "ml-IN", "bn-IN", "mr-IN"];
  const voices = locales.map((lang) => ({ lang, name: lang }));
  for (const locale of locales) assert.equal(core.findSpeechVoice(voices, locale).lang, locale);
  assert.equal(core.findSpeechVoice([{ lang: "en-US" }], "ta-IN"), null);
  assert.equal(core.findSpeechVoice([{ lang: "ta" }], "ta-IN").lang, "ta");
});

test("first-use flow asks language, then role, then opens the saved role", () => {
  const locales = ["en-IN", "hi-IN", "ta-IN", "te-IN", "kn-IN", "ml-IN", "bn-IN", "mr-IN"];
  for (const locale of locales) {
    assert.equal(core.firstUseStage(null, null, locales), "language");
    assert.equal(core.firstUseStage(locale, null, locales), "role");
    assert.equal(core.firstUseStage(locale, "patient", locales), "app");
    assert.equal(core.firstUseStage(locale, "clinic", locales), "app");
  }
});
