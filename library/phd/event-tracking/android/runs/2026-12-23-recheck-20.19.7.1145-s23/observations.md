# Observations — 2026-12-23-recheck-20.19.7.1145-s23

## O-1 · environment · TC-003 · RCS-a
Build 20.19.7.v202612231145 (90201970) on the S23: after relaunch 12:38:46 'UMAAgentHelper: UMA server url = https://igleanervademo.cyberlink.com (from InitTask, isTestServer=true)'; [UMA] Send --> recordEvent name=Launch_PHDA and landing_view carry mixpanel_device_id 'afd6db6c-f2c3-4de7-9747-dfd5fec6a5d0'. Server and device id as expected.

## O-2 · knowledge · TC-032 · RCS-a
Build 20.19.7.1145 shows a new 'Check Backup Protection' dialog on opening AI Photos (12:48): 'Make sure your device backup is enabled to keep your credits safe when switching phones or reinstalling the app.' with 'Back up now' / 'Later' / 'Don't show again'; 'Later' dismissed it, it did not show on the next AI Photos open (12:53). No [PHD-A] event seen for it.
Evidence: screenshots/TC-032-backup-dialog.png
