# AI Music Generator (Android) — eBug drafts, round R3, PDR-A 17.1.0 build 2612232

**Source:** Spec Agent v2 run `library/pdr/ai-music-generator/android/runs/2026-12-24-r3-full/` on 2026-12-24. Samsung Galaxy A55 SM-A5560, Android 17, Stage, Free account. Approved Android v1, REQ-006, TR261223-0075, 17.1.0.2612232.

**Status:** Filed on 2026-12-28 as DRA262612P0303 on TR261223-0075.

**Filed by:** ETHAN_HSU on 2026-12-28

**Legend:** Functional covers what the app does. S2 was chosen by the reviewer on 2026-12-28: the Design's drawing of the playing row counts as the requirement. RD owns the fix.

---

## 1. ISS-AMG-23 — Playing time stays at 00:00 after a tab change  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** O-21, TC-125  ·  **Reproduce:** 4/4  ·  **Verified on:** 17.1.0.2612232

> **QA note — not pasted into eBug.** Seen on 「Generated」 4 of 4 times (17:39, 17:41, 17:42 and 18:04), with and without favorites in the list, and once more when the same song was played on 「Favorite」 instead. The player does run: a screen recording holds the song's sound while every frame reads 00:00, and the phone's log shows the player started. Pausing and playing again does not help. Playing another song, or leaving and reopening My AI Music, does. TC-125 itself passes, as it only asks that the sound stops. Severity: no spec text says the time must advance. The Design draws the playing row with a part-filled ring and the playhead mid-way, but its time reads 00:00 as sample text. The reviewer chose S2 on 2026-12-28, reading that drawing as the requirement. Rounds 1 and 2 did not check this, so whether it is new in 2612232 is not known.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent] AI Music Generator: playing time stays at 00:00 when a song is replayed after switching tabs
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Magic」
3. Scroll to 「AI Music Generator」
4. Tap 「AI Music Generator」
5. Tap the history icon to open My AI Music with a finished song
6. Tap play on the song
7. Tap the 「Favorite」 tab
8. Tap the 「Generated」 tab
9. Tap play on the same song
10. Wait 5 seconds
11. Check the time, the ring on the pause button and the waveform

Result:
The song plays, but its time stays at 00:00 and the ring and the waveform do not move.
摘要：切換分頁後再播放同一首歌，有聲音，但時間停在 00:00，進度環與波形都不動。
{17.1.0_amg23_time_stays_zero.jpg} {17.1.0_amg23_first_play_normal.jpg} {17.1.0_amg23_player_log.txt}

Expect Result:
The time, the ring and the waveform move with the song, as they do the first time it is played.
摘要：時間、進度環與波形應隨歌曲前進，與第一次播放時相同。

Note:
Device: Samsung Galaxy A55 SM-A5560 / Android 17
Spec Link: Design, Recent Task (My AI Music) board (row of the playing song) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-25649
Basis: In-product — the same row counts normally on its first play, and other songs count normally after the switch.
<Claude Reviewed>
```

**Images:** `20261224_eBug_drafts_AI-Music-Generator-R3_17.1.0_images/01_ISS-AMG-23/`

---

## Not raised

| Finding | Reason |
|---|---|
| O-24 | S4, not filed. 「Generated」 reopens scrolled to the song that was on top of 「Favorite」. No spec covers the list position and nothing is lost. Also seen in R1. |
| TC-011 | R-016 only asks that the keyboard can be closed without losing the text. The hide key does that. A tap outside is an unsent PM question. |
| TC-014, TC-027 | Q-8. A paste or a tag can go over 5,000 characters. The app warns and blocks generation. Cutting the text is our assumption. |
| TC-029 | Whether 「Next」 shows before the first photo is picked needs PM confirmation. |
| TC-037 | Q-19. The Design has no information icon beside the reference images. |
| TC-056 | Q-5. No message when the music is ready. The spec draws none. |
| TC-143, TC-144 | Newest and Oldest sort by the time a song was marked as favorite. R-076 does not say which time counts. |
| TC-183 | The Samsung full-screen keyboard covers Rename in landscape until it is closed. PM confirmation is pending. |
| TC-185 | The landscape Music library has no search box and no Design frame shows one. Confirm the scope with PM. |
| O-3 | English labels on localized pages belong to the MUI rows, which are on hold. |
| O-5 | One opening took about 100 s to load, with no message, then worked. Seen once, not reproduced. |
| O-8 | One song failed on the server and its 5 credits were returned within 23 s. |
| O-17, O-18 | How the generator treats language and description against settings. The spec says results may vary. |

## Reconciliation against the report

All 216 non-MUI cases are accounted for: 157 Pass, 41 Fail, 18 Blocked. 40 rows (30 Fail, 10 Blocked) were carried with their R1 tickets and not run. Of the other 8 blocked rows and 11 failures, two failures are open tickets (see dedupe.txt), the rest are questions or missing test data. The 27 observations give one new entry. No question has been sent.

### Delta

| Step | Change | Entries |
|---|---|---|
| Failed rows and observations | 41 + 27 | 68 |
| Carried failures | −30 | 38 |
| Failures already ticketed, TC-028 and TC-154 | −2 | 36 |
| Failures awaiting a product decision | −9 | 27 |
| Tooling and environment observations | −14 | 13 |
| Knowledge observations, known tickets included | −10 | 3 |
| O-3 (MUI on hold) and O-24 (S4) | −2 | 1 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-160 | Pass | — | no new defect in the case checks |
| TC-001 | Fail | defect | carried, DRA262612P0254 |
| TC-002 | Blocked | defect | carried, DRA262612P0254 |
| TC-003 | Blocked | defect | carried, DRA262612P0254 |
| TC-004 | Blocked | defect | carried, DRA262612P0254 |
| TC-186 | Blocked | defect | carried, DRA262612P0254 |
| TC-005 | Blocked | defect | carried, DRA262612P0254 |
| TC-006 | Blocked | defect | carried, DRA262612P0254 |
| TC-007 | Pass | — | no new defect in the case checks |
| TC-008 | Pass | — | no new defect in the case checks |
| TC-009 | Pass | — | no new defect in the case checks |
| TC-010 | Fail | defect | carried, DRA262612P0255 |
| TC-187 | Fail | defect | carried, DRA262612P0255 |
| TC-011 | Fail | question | not raised, see Not raised |
| TC-188 | Pass | — | no new defect in the case checks |
| TC-012 | Pass | — | no new defect in the case checks |
| TC-013 | Pass | — | no new defect in the case checks |
| TC-014 | Fail | question | not raised, see Not raised |
| TC-015 | Pass | — | no new defect in the case checks |
| TC-189 | Fail | defect | carried, DRA262612P0256 |
| TC-016 | Pass | — | no new defect in the case checks |
| TC-017 | Pass | — | no new defect in the case checks |
| TC-018 | Pass | — | no new defect in the case checks |
| TC-019 | Pass | — | no new defect in the case checks |
| TC-020 | Pass | — | no new defect in the case checks |
| TC-021 | Pass | — | no new defect in the case checks |
| TC-022 | Pass | — | no new defect in the case checks |
| TC-023 | Pass | — | no new defect in the case checks |
| TC-024 | Pass | — | no new defect in the case checks |
| TC-025 | Pass | — | no new defect in the case checks |
| TC-026 | Pass | — | no new defect in the case checks |
| TC-027 | Fail | question | not raised, see Not raised |
| TC-028 | Fail | defect | open ticket, see dedupe.txt |
| TC-029 | Fail | question | not raised, see Not raised |
| TC-030 | Fail | defect | carried, DRA262612P0258 |
| TC-031 | Pass | — | no new defect in the case checks |
| TC-032 | Pass | — | no new defect in the case checks |
| TC-033 | Pass | — | no new defect in the case checks |
| TC-034 | Pass | — | no new defect in the case checks |
| TC-035 | Pass | — | no new defect in the case checks |
| TC-036 | Pass | — | no new defect in the case checks |
| TC-037 | Blocked | question | not raised, see Not raised |
| TC-038 | Pass | — | no new defect in the case checks |
| TC-191 | Pass | — | no new defect in the case checks |
| TC-039 | Pass | — | no new defect in the case checks |
| TC-040 | Pass | — | no new defect in the case checks |
| TC-041 | Pass | — | no new defect in the case checks |
| TC-190 | Fail | defect | carried, DRA262612P0256 |
| TC-042 | Pass | — | no new defect in the case checks |
| TC-046 | Fail | defect | carried, DRA262612P0259 |
| TC-047 | Pass | — | no new defect in the case checks |
| TC-048 | Blocked | test-data | no test data |
| TC-043 | Pass | — | no new defect in the case checks |
| TC-044 | Pass | — | no new defect in the case checks |
| TC-045 | Pass | — | no new defect in the case checks |
| TC-049 | Pass | — | no new defect in the case checks |
| TC-050 | Pass | — | no new defect in the case checks |
| TC-051 | Pass | — | no new defect in the case checks |
| TC-052 | Pass | — | no new defect in the case checks |
| TC-053 | Pass | — | no new defect in the case checks |
| TC-054 | Pass | — | no new defect in the case checks |
| TC-192 | Pass | — | no new defect in the case checks |
| TC-055 | Pass | — | no new defect in the case checks |
| TC-056 | Fail | question | not raised, see Not raised |
| TC-057 | Pass | — | no new defect in the case checks |
| TC-058 | Pass | — | no new defect in the case checks |
| TC-157 | Pass | — | no new defect in the case checks |
| TC-059 | Pass | — | no new defect in the case checks |
| TC-060 | Pass | — | no new defect in the case checks |
| TC-061 | Fail | defect | carried, DRA262612P0259 DRA262612P0260 |
| TC-062 | Fail | defect | carried, DRA262612P0261 |
| TC-063 | Pass | — | no new defect in the case checks |
| TC-064 | Fail | defect | carried, DRA262612P0262 |
| TC-065 | Fail | defect | carried, DRA262612P0263 |
| TC-216 | Pass | — | no new defect in the case checks |
| TC-068 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-069 | Pass | — | no new defect in the case checks |
| TC-070 | Pass | — | no new defect in the case checks |
| TC-071 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-072 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-073 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-074 | Pass | — | no new defect in the case checks |
| TC-075 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-076 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-077 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-078 | Pass | — | no new defect in the case checks |
| TC-079 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-080 | Pass | — | no new defect in the case checks |
| TC-081 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-082 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-083 | Pass | — | no new defect in the case checks |
| TC-084 | Pass | — | no new defect in the case checks |
| TC-085 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-086 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-087 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-088 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-089 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-090 | Pass | — | no new defect in the case checks |
| TC-091 | Pass | — | no new defect in the case checks |
| TC-092 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-093 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-094 | Pass | — | no new defect in the case checks |
| TC-095 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-096 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-097 | Pass | — | no new defect in the case checks |
| TC-098 | Pass | — | no new defect in the case checks |
| TC-099 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-100 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-101 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-102 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-103 | Pass | — | no new defect in the case checks |
| TC-104 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-105 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-106 | Pass | — | no new defect in the case checks |
| TC-107 | Pass | — | no new defect in the case checks |
| TC-108 | Pass | — | no new defect in the case checks |
| TC-109 | Pass | — | no new defect in the case checks |
| TC-110 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-111 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-112 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-113 | Pass | — | no new defect in the case checks |
| TC-114 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-115 | Pass | — | no new defect in the case checks |
| TC-116 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-117 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-118 | Pass | — | no new defect in the case checks |
| TC-119 | Pass | — | no new defect in the case checks |
| TC-163 | Fail | defect | carried, DRA262612P0264 |
| TC-197 | Blocked | defect | carried, DRA262612P0256 DRA262612P0264 |
| TC-162 | Pass | — | no new defect in the case checks |
| TC-161 | Blocked | test-data | no test data |
| TC-164 | Blocked | test-data | no test data |
| TC-165 | Blocked | test-data | no test data |
| TC-166 | Blocked | test-data | no test data |
| TC-168 | Blocked | test-data | no test data |
| TC-167 | Blocked | test-data | no test data |
| TC-153 | Pass | — | no new defect in the case checks |
| TC-121 | Pass | — | no new defect in the case checks |
| TC-122 | Pass | — | no new defect in the case checks |
| TC-123 | Pass | — | no new defect in the case checks |
| TC-124 | Pass | — | no new defect in the case checks |
| TC-125 | Pass | — | row passes, O-21 seen beside it: 1. ISS-AMG-23 |
| TC-193 | Pass | — | no new defect in the case checks |
| TC-126 | Fail | defect | carried, DRA262612P0266 |
| TC-194 | Fail | defect | carried, DRA262612P0256 |
| TC-127 | Pass | — | no new defect in the case checks |
| TC-128 | Pass | — | no new defect in the case checks |
| TC-129 | Pass | — | no new defect in the case checks |
| TC-130 | Pass | — | no new defect in the case checks |
| TC-195 | Pass | — | no new defect in the case checks |
| TC-131 | Pass | — | no new defect in the case checks |
| TC-134 | Blocked | defect | carried, DRA262612P0266 |
| TC-156 | Pass | — | no new defect in the case checks |
| TC-158 | Pass | — | no new defect in the case checks |
| TC-159 | Pass | — | no new defect in the case checks |
| TC-132 | Fail | defect | carried, DRA262612P0268 |
| TC-196 | Fail | defect | carried, DRA262612P0256 |
| TC-133 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-138 | Fail | defect | carried, DRA262612P0269 DRA262612P0270 |
| TC-139 | Pass | — | no new defect in the case checks |
| TC-140 | Fail | defect | carried, DRA262612P0266 |
| TC-142 | Pass | — | no new defect in the case checks |
| TC-199 | Fail | defect | carried, DRA262612P0256 |
| TC-143 | Fail | question | not raised, see Not raised |
| TC-144 | Fail | question | not raised, see Not raised |
| TC-145 | Pass | — | no new defect in the case checks |
| TC-146 | Pass | — | no new defect in the case checks |
| TC-147 | Pass | — | no new defect in the case checks |
| TC-154 | Fail | defect | open ticket, see dedupe.txt |
| TC-141 | Pass | — | no new defect in the case checks |
| TC-148 | Fail | defect | carried, DRA262612P0271 |
| TC-149 | Pass | — | no new defect in the case checks |
| TC-150 | Pass | — | no new defect in the case checks |
| TC-198 | Pass | — | no new defect in the case checks |
| TC-151 | Pass | — | no new defect in the case checks |
| TC-152 | Pass | — | no new defect in the case checks |
| TC-169 | Pass | — | no new defect in the case checks |
| TC-170 | Pass | — | no new defect in the case checks |
| TC-171 | Fail | defect | carried, DRA262612P0273 |
| TC-172 | Pass | — | no new defect in the case checks |
| TC-173 | Pass | — | no new defect in the case checks |
| TC-174 | Fail | defect | carried, DRA262612P0259 |
| TC-175 | Pass | — | no new defect in the case checks |
| TC-176 | Pass | — | no new defect in the case checks |
| TC-177 | Pass | — | no new defect in the case checks |
| TC-179 | Fail | defect | carried, DRA262612P0266 |
| TC-180 | Blocked | defect | carried, DRA262612P0264 |
| TC-181 | Pass | — | no new defect in the case checks |
| TC-182 | Pass | — | no new defect in the case checks |
| TC-183 | Fail | question | not raised, see Not raised |
| TC-185 | Fail | question | not raised, see Not raised |
| TC-201 | Fail | defect | carried, DRA262612P0254 |
| TC-202 | Pass | — | no new defect in the case checks |
| TC-203 | Pass | — | no new defect in the case checks |
| TC-204 | Pass | — | no new defect in the case checks |
| TC-205 | Fail | defect | carried, DRA262612P0254 |
| TC-206 | Pass | — | no new defect in the case checks |
| TC-207 | Pass | — | no new defect in the case checks |
| TC-209 | Fail | defect | carried, DRA262612P0254 |
| TC-210 | Pass | — | no new defect in the case checks |
| TC-211 | Pass | — | no new defect in the case checks |
| TC-200 | Pass | — | no new defect in the case checks |
| TC-213 | Fail | defect | carried, DRA262612P0254 |
| TC-214 | Pass | — | no new defect in the case checks |
| TC-215 | Pass | — | no new defect in the case checks |
| TC-135 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-136 | Pass | — | no new defect in the case checks |
| TC-137 | Fail | defect | carried, DRA262612P0265 |
| TC-120 | Fail | defect | carried, DRA262612P0269 |
| TC-178 | Pass | — | no new defect in the case checks |
| TC-184 | Blocked | defect | carried, DRA262612P0254 |
| TC-208 | Fail | defect | carried, DRA262612P0274 |
| TC-212 | Pass | — | no new defect in the case checks |
| TC-066 | Pass | — | no new defect in the case checks |
| TC-067 | Pass | — | passes, open ticket seen beside it, see dedupe.txt |
| TC-155 | Pass | — | no new defect in the case checks |
| O-1 | observation | tooling | keyboard positions of this phone |
| O-2 | observation | environment | setup note |
| O-3 | observation | finding | held for MUI |
| O-4 | observation | environment | another device on the shared account |
| O-5 | observation | knowledge | KF-002, one slow load |
| O-6 | observation | environment | another device on the shared account |
| O-7 | observation | tooling | launch and recording on this phone |
| O-8 | observation | environment | refunded server failure |
| O-9 | observation | knowledge | pitch, replaced by voice-check.py |
| O-10 | observation | knowledge | duration and silence, see dedupe.txt |
| O-11 | observation | knowledge | KP-070, list reopened |
| O-12 | observation | tooling | word timing tool |
| O-13 | observation | environment | another device on the shared account |
| O-14 | observation | knowledge | pitch, replaced by voice-check.py |
| O-15 | observation | knowledge | duration and silence, see dedupe.txt |
| O-16 | observation | environment | another device on the shared account |
| O-17 | observation | knowledge | KF-010, Malay read as Indonesian |
| O-18 | observation | knowledge | KF-009, description against settings |
| O-19 | observation | knowledge | duration, see dedupe.txt |
| O-20 | observation | tooling | one speech check at a time |
| O-21 | observation | finding | 1. ISS-AMG-23 |
| O-22 | observation | environment | solved, TC-127 passes |
| O-23 | observation | tooling | positions of this phone |
| O-24 | observation | finding | S4, not filed |
| O-25 | observation | environment | setup note |
| O-26 | observation | tooling | recipes for this phone |
| O-27 | observation | knowledge | see dedupe.txt |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1 |

### Filing order

**1** filed on 2026-12-28 as DRA262612P0303.
