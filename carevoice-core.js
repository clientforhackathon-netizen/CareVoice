(function attachCareVoiceCore(root, factory) {
  const core = factory();
  if (typeof module === "object" && module.exports) module.exports = core;
  if (root) root.CareVoiceCore = core;
})(typeof globalThis === "object" ? globalThis : this, function createCareVoiceCore() {
  "use strict";

  const DAY_MS = 24 * 60 * 60 * 1000;
  const ALARM_LENGTH_MS = 10 * 60 * 1000;

  function reminderAt(record) {
    const stored = record && Number(new Date(record.reminderAt).getTime());
    if (Number.isFinite(stored) && stored > 0) return stored;
    const appointmentAt = Number(new Date(record && record.when).getTime());
    return Number.isFinite(appointmentAt) ? appointmentAt - DAY_MS : NaN;
  }

  function inspectAlarm(record, now = Date.now()) {
    if (!record || ["acknowledged", "missed", "contacted"].includes(record.status)) {
      return { action: "done" };
    }
    const plannedAt = reminderAt(record);
    const startedAt = record.status === "ringing" && record.alarmStartedAt
      ? Number(new Date(record.alarmStartedAt).getTime())
      : plannedAt;
    if (!Number.isFinite(startedAt)) return { action: "invalid" };
    if (now < startedAt) return { action: "wait", startsAt: startedAt };
    const elapsed = now - startedAt;
    if (elapsed >= ALARM_LENGTH_MS) {
      return { action: "missed", startedAt, missedAt: startedAt + ALARM_LENGTH_MS };
    }
    return {
      action: "ring",
      startedAt,
      remainingMs: ALARM_LENGTH_MS - elapsed,
    };
  }

  function findSpeechVoice(voices, language) {
    const wanted = String(language || "").toLowerCase();
    if (!wanted) return null;
    const list = Array.isArray(voices) ? voices : [];
    return list.find((voice) => String(voice.lang || "").toLowerCase() === wanted)
      || list.find((voice) => String(voice.lang || "").toLowerCase().startsWith(wanted.slice(0, 2) + "-"))
      || list.find((voice) => String(voice.lang || "").toLowerCase() === wanted.slice(0, 2))
      || null;
  }

  function firstUseStage(language, role, supportedLanguages) {
    if (!Array.isArray(supportedLanguages) || !supportedLanguages.includes(language)) return "language";
    if (role !== "patient" && role !== "clinic") return "role";
    return "app";
  }

  function claimNoResponseNotification(record, timestamp = new Date().toISOString()) {
    if (!record || record.followupNotifiedAt) return false;
    record.followupNotifiedAt = timestamp;
    return true;
  }

  function acknowledge(record, timestamp = new Date().toISOString()) {
    if (!record || record.status !== "ringing") return false;
    record.status = "acknowledged";
    record.acknowledgedAt = timestamp;
    return true;
  }

  function markNoResponse(record, now = Date.now()) {
    if (!record || !["scheduled", "ringing"].includes(record.status)) return false;
    const state = inspectAlarm(record, now);
    if (state.action !== "missed") return false;
    record.status = "missed";
    record.missedAt = new Date(state.missedAt).toISOString();
    record.alarmEndedAt = record.missedAt;
    return true;
  }

  return {
    DAY_MS,
    ALARM_LENGTH_MS,
    reminderAt,
    inspectAlarm,
    findSpeechVoice,
    firstUseStage,
    claimNoResponseNotification,
    acknowledge,
    markNoResponse,
  };
});
