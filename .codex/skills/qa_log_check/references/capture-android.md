# Capturing tracking events on Android

The app writes each tracking event to logcat, one line per event and sink, under a tag the product's
`qa_log_check.json` names (`platforms.android.sinks[].tag`). Two line forms are read:

- `<tag>: <Event>:{json params}` — an event with params;
- `<tag>: logEvent name=<Event>` — an event without params.

A line the generic forms do not cover can be given its own pattern in the settings file (`"re"`, with named groups
`event` and, when there are params, `json`).

## During a run

1. At the start of each segment: `node scripts/device-android.ts <run dir> logcat start` (the phone keeps only about
   1 MB of log, so a capture started late has lost the first events). Name each journey with `case <ID>` so the
   per-case split of the log names it.
2. Run the journeys.
3. At the end of each segment: `node scripts/device-android.ts <run dir> pull-logs <segment>` (`--end` for the last
   one). The pulled folder holds the live capture, a dump of the ring buffer and the per-case split; the checker
   reads them all and drops the lines that repeat.
4. Score: `node scripts/log-check.ts check <events.json> <run dir>/logs --platform android --product <product>`.

Quick look without a run folder: `adb logcat -s "<tag 1>:I" "<tag 2>:I"` prints only the tracking lines (the tags
as in the settings file), useful to see whether an action fires anything at all before writing a journey for it.

## States

The paid state usually comes from the app's debug menu (the product's profile names it). A real subscription or
purchase is made only with the test account the product's rules name, and only where they allow it.
