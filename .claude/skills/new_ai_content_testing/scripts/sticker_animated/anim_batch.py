"""Animated Sticker batch: positional enumerate + apply + capture (grid tiles animate, so no image tracking).

Preconditions: Animated Stickers room open on the grey canvas, sheet in HALF state
(grid 1564-2098 on Galaxy A55 1080x2340), category CATEGORY selected (cat.py works: same ids).
Per app index k (1-based, row-major 4 cols):
  place row fully visible (slow drags + phase correction from dump) -> read crown node
  -> crop tile -> tap -> wait -> 3 canvas frames (motion metric) -> Undo -> verify canvas clean.
env: TEST_OUTDIR (cat dir, has sheet_list.json), ADB_SERIAL, LIMIT (default sheet count + 8), START_IDX
Writes batch_log.jsonl (status PASS = a sticker appeared; NOT a final verdict), tiles/, frames/, strips/.
"""
import sys, os, json, time, subprocess
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np, cv2
from uiauto import Device

SER = os.environ.get("ADB_SERIAL", "R5CX30YHZHV")
B = os.environ["TEST_OUTDIR"].replace("\\", "/")
ROOT = os.path.dirname(B)
d = Device(SER)
SHEET = json.load(open(f"{B}/sheet_list.json", encoding="utf-8"))
LIMIT = int(os.environ.get("LIMIT", len(SHEET) + 8))
START = int(os.environ.get("START_IDX", 1))
COLX = [130, 394, 659, 923]
PITCH, TOP0, GRID_Y1, GRID_Y2, TILE_H = 213, 1580, 1564, 2098, 181
UNDO = (404, 2156)
for sub in ("tiles", "frames", "strips"):
    os.makedirs(f"{B}/{sub}", exist_ok=True)
LOG = f"{B}/batch_log.jsonl"
done = set()
if os.path.exists(LOG):
    for l in open(LOG, encoding="utf-8"):
        try:
            done.add(json.loads(l)["app_idx"])
        except Exception:
            pass


def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)


def shot():
    for _ in range(4):
        raw = subprocess.run(["adb", "-s", SER, "exec-out", "screencap", "-p"], capture_output=True, timeout=30).stdout
        im = cv2.imdecode(np.frombuffer(raw, np.uint8), 1)
        if im is not None:
            return im
        time.sleep(1)
    raise RuntimeError("screencap failed")


def canvas_ink(im):
    """non-grey pixel count in the canvas (avoids debug overlay top-left and scrollbar)."""
    a = im[380:1150, 20:1040].astype(int)
    return int((np.abs(a - 128).sum(2) > 45).sum())


def tiles():
    for _ in range(5):
        n = d.dump()
        t = [x for x in n if x["id"] == "sticker_icon"]
        if t:
            crowns = [x for x in n if x["id"] == "sticker_premium_icon"]
            return t, crowns
        time.sleep(0.8)
    raise RuntimeError("no sticker_icon in dump (sheet closed?)")


offset = 0  # pixels scrolled from top


def measure(expected):
    t, _ = tiles()
    full = [x for x in t if x["y2"] - x["y1"] >= TILE_H - 2]
    y1 = min(x["y1"] for x in full)
    # offset = TOP0 + R*PITCH - y1 for integer R; choose closest to expected
    R = round((expected - TOP0 + y1) / PITCH)
    return TOP0 + R * PITCH - y1


def collapse():
    """cat.py leaves the sheet expanded (grid from y~501); geometry here assumes HALF (grid 1564)."""
    for _ in range(3):
        n = d.dump()
        bs = [x for x in n if x["id"] == "bottomSheet"]
        if bs and bs[0]["y1"] >= 1200:
            return
        if bs:
            d.swipe(540, bs[0]["y1"] + 50, 540, 1450, 600); time.sleep(1.2)
    raise RuntimeError("sheet not in half state")


def to_top():
    global offset
    collapse()
    for _ in range(12):
        d.swipe(540, 1650, 540, 2080, 120); time.sleep(0.25)
    time.sleep(1)
    offset = 0
    offset = measure(0)
    if offset != 0:
        log("WARN to_top offset", offset)


def drag(dy):
    """scroll content up by ~dy px (slow, no fling); returns after re-measure."""
    global offset
    exp = offset + dy
    slop = 30 if dy > 0 else -30
    y0 = 2050 if dy > 0 else 1600
    d.swipe(540, y0, 540, int(y0 - dy - slop), 1600); time.sleep(0.9)
    offset = measure(exp)


def place(row):
    """ensure row fully visible; returns its y1."""
    for _ in range(6):
        y1 = TOP0 + row * PITCH - offset
        if GRID_Y1 <= y1 and y1 + TILE_H <= GRID_Y2 - 4:
            return y1
        drag(y1 - TOP0)
    raise RuntimeError(f"cannot place row {row} offset {offset}")


def wait_clean(limit=6):
    t = time.time()
    while time.time() - t < limit:
        im = shot()
        if canvas_ink(im) < 2500:
            return True, im
        time.sleep(0.6)
    return False, im


def strip(k, tile, frames):
    o = SHEET[k - 1] if k <= len(SHEET) else None
    H = 300
    parts = []
    if o and os.path.exists(f"{ROOT}/sheet_thumbs/{o['guid']}.jpg"):
        parts.append(cv2.resize(cv2.imread(f"{ROOT}/sheet_thumbs/{o['guid']}.jpg"), (H, H)))
    else:
        parts.append(np.zeros((H, H, 3), np.uint8))
    parts.append(cv2.resize(tile, (H, H)))
    for f in frames:
        c = f[330:1150, 180:900]
        parts.append(cv2.resize(c, (int(H * 720 / 820), H)))
    s = np.hstack([np.pad(p, ((0, 0), (0, 6), (0, 0)), constant_values=255) for p in parts])
    lab = np.full((40, s.shape[1], 3), 255, np.uint8)
    txt = f"#{k}  sheet-row{k}: {o['guid'] if o else '-'} {o['usage'] if o else ''}"
    cv2.putText(lab, txt, (8, 28), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 0), 2)
    cv2.imwrite(f"{B}/strips/{k:04d}.png", np.vstack([lab, s]))


def main():
    to_top()
    ok, _ = wait_clean(3)
    if not ok:
        d.tap(*UNDO); time.sleep(1.5)
    end = False
    for k in range(START, LIMIT + 1):
        if k in done:
            continue
        row, col = (k - 1) // 4, (k - 1) % 4
        y1 = place(row)
        t, crowns = tiles()
        slot = [x for x in t if abs(x["cx"] - COLX[col]) < 40 and abs(x["y1"] - y1) < 20]
        if not slot:
            log(f"END no tile at #{k} (row {row} col {col}) -> category has {k-1} items")
            end = True
            break
        s = slot[0]
        crown = any(s["x1"] <= c["cx"] <= s["x2"] and s["y1"] <= c["cy"] <= s["y2"] for c in crowns)
        pre = shot()
        tile = pre[s["y1"]:s["y2"], s["x1"]:s["x2"]].copy()
        cv2.imwrite(f"{B}/tiles/{k:04d}.png", tile)
        d.tap(s["cx"], s["cy"]); time.sleep(2.6)
        frames = []
        for i in range(3):
            frames.append(shot()); time.sleep(0.5)
        for i, f in enumerate(frames):
            cv2.imwrite(f"{B}/frames/{k:04d}_{i}.jpg", f[89:1310], [cv2.IMWRITE_JPEG_QUALITY, 85])
        ink = canvas_ink(frames[0])
        a = [f[330:1150, 180:900].astype(int) for f in frames]
        motion = int(max((np.abs(a[0] - a[1]).sum(2) > 30).sum(), (np.abs(a[0] - a[2]).sum(2) > 30).sum()))
        strip(k, tile, frames)
        status = "PASS" if ink > 4000 else "FAIL"
        d.tap(*UNDO); time.sleep(1.2)
        clean, im = wait_clean()
        if not clean:  # second undo attempt
            d.tap(*UNDO); time.sleep(1.5)
            clean, im = wait_clean()
        rec = {"app_idx": k, "row": row, "col": col, "crown": crown, "ink": ink, "motion": motion,
               "status": status, "undo_clean": clean, "offset": offset,
               "guid_by_row": SHEET[k - 1]["guid"] if k <= len(SHEET) else None,
               "usage_by_row": SHEET[k - 1]["usage"] if k <= len(SHEET) else None,
               "strip": f"strips/{k:04d}.png", "t": time.strftime("%H:%M:%S")}
        open(LOG, "a", encoding="utf-8").write(json.dumps(rec, ensure_ascii=False) + "\n")
        log(f"[{k}/{LIMIT}] {status} crown={crown} ink={ink} motion={motion} clean={clean}")
        if not clean:
            raise RuntimeError(f"canvas not clean after undo at #{k}")
    log("DONE", "end_reached" if end else "limit_reached")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        import traceback; traceback.print_exc()
        log("BATCH_CRASH", e)
        sys.exit(1)
