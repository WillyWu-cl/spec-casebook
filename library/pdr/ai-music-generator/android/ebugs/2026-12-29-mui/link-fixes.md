# Spec link fixes, 29 December 2026

31 of the 37 tickets DRA262612P0308 to P0344 named one Figma board and opened another. All 31 were corrected on eCL and read back; none was skipped.

- **Boards** (spec set 2026-12-22, `extracted/boards/`): AI Music Generator (form states) = 2907-19955, Landscape — AI Music Generator = 2985-54875, Main flow = 2897-14681, Error = 2971-6602, Recent Task (My AI Music) = 2914-23123. PM 83-7955 is the arrow to the demo page on the Entry points board.
- **How:** eBug page › Edit › Description › Save (`web-form.md`, Correcting a filed IF3 ticket).
- **Also changed:** OS Language, empty before, is 24 Languages on the 31. The form does not save without it.
- **Unchanged on read-back:** every other field, including status, handlers, owner, severity, title and attachments, and the rest of the description. No comments.
- **Cause:** two wrong node numbers in this batch's `generators/build.py`. The format check now fails a label that does not match its board.
- **Full records before and after:** `upload/link-fix-records/` (local only).

| Ticket | Label | Wrong address | Right address |
|---|---|---|---|
| DRA262612P0308 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0310 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0311 | Design, Landscape — AI Music Generator board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2971-6602 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2985-54875 |
| DRA262612P0312 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0314 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0317 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0319 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0320 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0321 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0322 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0323 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0325 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0326 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0327 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0328 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0329 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0330 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0331 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0332 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0333 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0334 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0335 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0336 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0337 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0338 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0339 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0340 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0341 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0342 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0343 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |
| DRA262612P0344 | Design, AI Music Generator (form states) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681 | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955 |

## Already right, not touched

| Ticket | Label | Address |
|---|---|---|
| DRA262612P0309 | Design, Recent Task (My AI Music) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123 |
| DRA262612P0313 | PM, Entry points and demo page board | https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955 |
| DRA262612P0315 | PM, Entry points and demo page board | https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955 |
| DRA262612P0316 | PM, Entry points and demo page board | https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955 |
| DRA262612P0318 | PM, Entry points and demo page board | https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955 |
| DRA262612P0324 | Design, Recent Task (My AI Music) board | https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123 |

## Second batch, checked only

DRA262612P0350 to P0354 (`../2026-12-29-mui-2/`): all 5 links open the board their label names.
