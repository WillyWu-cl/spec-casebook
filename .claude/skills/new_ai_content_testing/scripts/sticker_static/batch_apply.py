"""Apply every new Decoration static sticker once and capture the preview.

Loop per sticker (app grid index i, 1-based):
  sheet open & expanded -> identify visible tiles by image (vs enumeration crops)
  -> scroll until target visible -> verify identity -> tap
  -> wait for sticker edit state -> screenshot -> locate selection frame -> crop
  -> Undo -> [+] -> Add Sticker -> sheet back
Progress is appended to batch_log.jsonl so the run can resume (START_IDX).
"""
import sys, os, json, time, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import numpy as np, cv2
from uiauto import Device
from feat import from_tile, dist

SER = os.environ.get("ADB_SERIAL", "R5CX30YHZHV")
B = os.environ["TEST_OUTDIR"].replace("\\", "/")
import glob as _glob
d = Device(SER)
CAT = os.environ.get("CATEGORY")
FAST = os.environ.get("FAST", "0") == "1"   # pixel tile grid only works in Light appearance
os.makedirs(f"{B}/previews", exist_ok=True)
os.makedirs(f"{B}/preview_crops", exist_ok=True)
MAP = json.load(open(f"{B}/app_map.json", encoding="utf-8"))
NT = len(_glob.glob(f"{B}/app_tiles/*.png"))
REF = {}
for i in range(1, NT + 1):
    REF[i] = from_tile(cv2.cvtColor(cv2.imread(f"{B}/app_tiles/{i:04d}.png"), cv2.COLOR_BGR2RGB))




def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)


def shot():
    for _ in range(3):
        raw = subprocess.run(["adb", "-s", SER, "exec-out", "screencap", "-p"], capture_output=True, timeout=30).stdout
        im = cv2.imdecode(np.frombuffer(raw, np.uint8), 1)
        if im is not None:
            return im
        time.sleep(1)
    raise RuntimeError("screencap failed")


def ids(nodes):
    return {n["id"] for n in nodes}


def wait_nodes(pred, limit=10, interval=0.6):
    t = time.time()
    while time.time() - t < limit:
        n = d.dump()
        if n and pred(n):
            return n
        time.sleep(interval)
    return None


def ensure_sheet():
    """Make sure the static-sticker sheet is open, expanded, on Decoration."""
    n = d.dump()
    I = ids(n)
    if "bottomSheet" not in I:
        if "addStickerBtn" not in I:
            if "showMenuBtn" in I:
                c = [x for x in n if x["id"] == "showMenuBtn"][0]
                d.tap(c["cx"], c["cy"])
            n = wait_nodes(lambda n: "addStickerBtn" in ids(n), 6)
            if not n:
                raise RuntimeError("no addStickerBtn")
        c = [x for x in n if x["id"] == "addStickerBtn"][0]
        d.tap(c["cx"], c["cy"])
        n = wait_nodes(lambda n: "bottomSheet" in ids(n) and "sticker_icon" in ids(n), 10)
        if not n:
            raise RuntimeError("sheet did not open")
    bs = [x for x in n if x["id"] == "bottomSheet"][0]
    if bs["y1"] > 600:
        d.swipe(540, bs["y1"] + 50, 540, 300, 500)
        time.sleep(1.0)
        n = wait_nodes(lambda n: "bottomSheet" in ids(n) and [x for x in n if x["id"] == "bottomSheet"][0]["y1"] < 600, 6)
        if not n:
            raise RuntimeError("sheet not expanded")
    sel = [x for x in n if x["id"] == "categoryName" and x["text"] == "Decoration"]
    if not sel or not sel[0].get("selected", False) and False:
        pass
    return n


def visible(n, img):
    rv = [x for x in n if x["id"] == "stickerRecycleView"][0]
    T = [x for x in n if x["id"] == "sticker_icon" and x["y2"] - x["y1"] >= 181
         and x["y1"] >= rv["y1"] and x["y2"] <= rv["y2"]]
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    out = []
    for x in T:
        out.append((x, from_tile(rgb[x["y1"]:x["y2"], x["x1"]:x["x2"]])))
    return out, rv


def identify(vis, hint):
    """Return global index of vis[0] using vote of nearest refs around hint."""
    votes = {}
    for k, (_, f) in enumerate(vis):
        lo, hi = max(1, hint - 60), min(NT, hint + 60)
        best = min(range(lo, hi + 1), key=lambda j: dist(f, REF[j]))
        if dist(f, REF[best]) < 6:
            votes[best - k] = votes.get(best - k, 0) + 1
    if not votes:  # widen search
        for k, (_, f) in enumerate(vis[:8]):
            best = min(REF, key=lambda j: dist(f, REF[j]))
            if dist(f, REF[best]) < 6:
                votes[best - k] = votes.get(best - k, 0) + 1
    if not votes:
        return None
    return max(votes, key=votes.get)


def to_top():
    for _ in range(int(os.environ.get("TOP_FLINGS", "8"))):
        d.swipe(540, 800, 540, 2000, 250); time.sleep(0.35)
    time.sleep(0.8)


FLAG = {}


def goto_and_tap(i):
    FLAG.clear()
    hint = i
    topped = False
    for attempt in range(25):
        n = ensure_sheet()
        img = shot()
        vis, rv = visible(n, img)
        cands = [(dist(f, REF[i]), node) for node, f in vis]
        exact = [c for c in cands if c[0] < 3]
        if len(exact) == 1 and not any(dist(REF[j], REF[i]) < 3 for j in REF if j != i):
            d.tap(exact[0][1]["cx"], exact[0][1]["cy"])
            return exact[0][0]
        first = identify(vis, hint)
        if first is None:
            if not topped:
                log("cannot identify tiles -> scroll to top"); to_top(); topped = True; hint = 1; continue
            if CAT and attempt < 4:
                from cat import select_category
                log("cannot identify tiles -> reselect", CAT); select_category(d, CAT); to_top(); hint = 1; continue
            raise RuntimeError("cannot identify visible tiles")
        k = i - first
        if 0 <= k < len(vis):
            node, f = vis[k]
            dd = dist(f, REF[i])
            if dd >= 6:
                if not topped:
                    log(f"identity d={dd:.1f} -> scroll to top and re-locate"); to_top(); topped = True; hint = 1; continue
                # neighbours confirmed the position (identify voted) but this cell's live
                # thumbnail differs from the enumerated one: tap by position, keep evidence
                os.makedirs(f"{B}/live_tile_mismatch", exist_ok=True)
                cv2.imwrite(f"{B}/live_tile_mismatch/{i:04d}_live.png", img[node["y1"]:node["y2"], node["x1"]:node["x2"]])
                cv2.imwrite(f"{B}/live_tile_mismatch/{i:04d}_screen.jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 80])
                FLAG["live_thumb_mismatch"] = round(dd, 1)
                log(f"live thumbnail mismatch d={dd:.1f} at #{i}: tapping by position")
                d.tap(node["cx"], node["cy"])
                return dd
            d.tap(node["cx"], node["cy"])
            return dd
        # scroll: rows to move (4 per row), 213px per row
        rows = (i - 1) // 4 - (first - 1) // 4
        if k < 0:
            rows = rows  # negative
        mid_target = rows - 2  # land target in 3rd row
        px = int(max(-6, min(6, mid_target)) * 213)
        if px == 0:
            px = 213 if k > 0 else -213
        y0 = 1300
        d.swipe(540, y0 + px / 2, 540, y0 - px / 2, 1200)
        time.sleep(0.8)
        hint = first + rows * 4
    raise RuntimeError("could not reach tile")


def find_frame(img):
    """Locate the four white corner handles of the selection frame."""
    roi = img[89:1730]
    white = (roi.min(2) >= 248).astype(np.uint8)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))
    op = cv2.morphologyEx(white, cv2.MORPH_OPEN, k)
    n, lab, st, cen = cv2.connectedComponentsWithStats(op)
    c = []
    for j in range(1, n):
        x, y, w, h, a = st[j]
        if 14 <= w <= 34 and 14 <= h <= 34 and 150 <= a <= 900:
            c.append((cen[j][0], cen[j][1] + 89))
    # pick 4 that form an axis-aligned rectangle
    best = None
    for p in c:
        for q in c:
            if q[0] - p[0] > 40 and q[1] - p[1] > 40:
                need = [(p[0], q[1]), (q[0], p[1])]
                ok = all(any(abs(r[0] - t[0]) < 8 and abs(r[1] - t[1]) < 8 for r in c) for t in need)
                if ok:
                    area = (q[0] - p[0]) * (q[1] - p[1])
                    if best is None or area > best[0]:
                        best = (area, int(p[0]), int(p[1]), int(q[0]), int(q[1]))
    return best[1:] if best else None


def undo_and_reopen():
    n = d.dump()
    u = [x for x in n if x["id"] == "undoBtn"]
    if not u:
        raise RuntimeError("no undoBtn")
    d.tap(u[0]["cx"], u[0]["cy"])
    time.sleep(1.0)
    n = wait_nodes(lambda n: "showMenuBtn" in ids(n), 6)
    m = [x for x in n if x["id"] == "showMenuBtn"][0]
    d.tap(m["cx"], m["cy"])
    n = wait_nodes(lambda n: "addStickerBtn" in ids(n), 6)
    if not n:
        raise RuntimeError("no addStickerBtn after +")
    a = [x for x in n if x["id"] == "addStickerBtn"][0]
    d.tap(a["cx"], a["cy"])
    n = wait_nodes(lambda n: "bottomSheet" in ids(n) and "sticker_icon" in ids(n), 10)
    if not n:
        raise RuntimeError("sheet did not reopen")


COLS = [(38, 241), (302, 505), (567, 770), (831, 1034)]
UNDO, PLUS, ADDST = (323, 2156), (782, 2156), (913, 2026)


def img_tiles(img):
    """Tile boxes from pixels (expanded sheet; recycler y 609-2099)."""
    a = img[609:2099].astype(int)
    hit = np.zeros(a.shape[0], bool)
    for x1, _ in COLS:
        s = a[:, x1 + 4:x1 + 9]
        hit |= (np.abs(s - 217).max(2) <= 3).all(1)
    out = []
    y = 0
    while y < len(hit):
        if hit[y]:
            s0 = y
            while y < len(hit) and hit[y]:
                y += 1
            y1, y2 = s0 + 609 - 5, y + 609 + 5
            if y2 - y1 >= 178 and y1 >= 609 and y2 <= 2099:
                for x1, x2 in COLS:
                    out.append({"x1": x1, "x2": x2, "y1": y1, "y2": y1 + 181,
                                "cx": (x1 + x2) // 2, "cy": y1 + 90})
        y += 1
    return out


def fast_vis(img):
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    T = img_tiles(img)
    return [(x, from_tile(rgb[x["y1"]:x["y2"], x["x1"]:x["x2"]])) for x in T]


def sheet_expanded(img):
    # expanded sheet: category strip area white, recycler rows detected
    return len(img_tiles(img)) >= 8


def fast_goto_and_tap(i, hint):
    for attempt in range(25):
        img = shot()
        if not sheet_expanded(img):
            ensure_sheet()
            img = shot()
        vis = fast_vis(img)
        first = identify(vis, hint)
        if first is None:
            ensure_sheet(); continue
        k = i - first
        if 0 <= k < len(vis):
            node, f = vis[k]
            dd = dist(f, REF[i])
            if dd >= 6:
                raise RuntimeError(f"identity check failed d={dd:.1f}")
            d.tap(node["cx"], node["cy"])
            return dd
        rows = (i - 1) // 4 - (first - 1) // 4
        px = int(max(-6, min(6, rows - 2)) * 213) or (213 if k > 0 else -213)
        d.swipe(540, 1300 + px / 2, 540, 1300 - px / 2, 1200)
        time.sleep(0.8)
        hint = first + rows * 4
    raise RuntimeError("could not reach tile")


def fast_reopen():
    d.tap(*UNDO); time.sleep(1.0)
    d.tap(*PLUS); time.sleep(1.0)
    d.tap(*ADDST); time.sleep(1.8)
    d.swipe(540, 1365, 540, 300, 500); time.sleep(1.0)


def run_one(i):
    t0 = time.time()
    dd = fast_goto_and_tap(i, i) if FAST else goto_and_tap(i)
    fr = None
    for _ in range(6):
        time.sleep(1.0)
        img = shot()
        fr = find_frame(img)
        if fr:
            break
    if not fr:
        n = d.dump()
        if not ("addPhotoOpacityModeBtn" in ids(n) and "bottomSheet" not in ids(n)):
            cv2.imwrite(f"{B}/previews/{i:04d}_FAIL.jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 80])
            texts = [x["text"] for x in n if x["text"]][:30]
            raise RuntimeError(f"no edit state after tap; texts={texts}")
        time.sleep(1.0); img = shot(); fr = find_frame(img)
    cv2.imwrite(f"{B}/previews/{i:04d}.jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 85])
    std = None
    if fr:
        x1, y1, x2, y2 = fr
        crop = img[y1 + 6:y2 - 6, x1 + 6:x2 - 6]
        cv2.imwrite(f"{B}/preview_crops/{i:04d}.png", crop)
        std = round(float(crop.std()), 1)
    fast_reopen()
    return {"tile_dist": round(dd, 2), "frame": fr, "crop_std": std, "secs": round(time.time() - t0, 1), **FLAG}


def run_one_slow(i):
    t0 = time.time()
    dd = goto_and_tap(i)
    n = wait_nodes(lambda n: "addPhotoOpacityModeBtn" in ids(n) and "bottomSheet" not in ids(n), 12)
    if not n:
        img = shot()
        cv2.imwrite(f"{B}/previews/{i:04d}_FAIL.jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 80])
        texts = [x["text"] for x in d.dump() if x["text"]][:30]
        raise RuntimeError(f"no edit state after tap; texts={texts}")
    time.sleep(0.8)  # let the sticker finish rendering
    img = shot()
    cv2.imwrite(f"{B}/previews/{i:04d}.jpg", img, [cv2.IMWRITE_JPEG_QUALITY, 85])
    fr = find_frame(img)
    if fr:
        x1, y1, x2, y2 = fr
        crop = img[y1 + 6:y2 - 6, x1 + 6:x2 - 6]
        cv2.imwrite(f"{B}/preview_crops/{i:04d}.png", crop)
        std = float(crop.std()) if crop.size else 0.0
    else:
        std = None
    undo_and_reopen()
    return {"tile_dist": round(dd, 2), "frame": fr, "crop_std": None if std is None else round(std, 1),
            "secs": round(time.time() - t0, 1)}


def main():
    start = int(os.environ.get("START_IDX", "1"))
    end = int(os.environ.get("END_IDX", "99999"))
    logf = open(f"{B}/batch_log.jsonl", "a", encoding="utf-8")
    ensure_sheet(); to_top()
    for row in MAP:
        i = row["app_idx"]
        if not (start <= i <= end):
            continue
        only = os.environ.get("ONLY_IDX")
        if only and str(i) not in only.split(","):
            continue
        rec = {"app_idx": i, "sheet_order": row["order"], "guid": row["guid"], "name": row["name"], "category": CAT, "attempts": []}
        for att in range(1, 4):
            try:
                r = run_one(i)
                rec["attempts"].append({"ok": True, **r})
                rec["status"] = "PASS" if r["frame"] else "PASS_NOFRAME"
                break
            except Exception as e:
                rec["attempts"].append({"ok": False, "error": str(e)[:300]})
                log(f"[{i}/{end}] attempt {att} Error: {e}")
                try:
                    n = d.dump()
                    I = ids(n)
                    if "addPhotoOpacityModeBtn" in I and "bottomSheet" not in I:
                        undo_and_reopen()
                except Exception as e2:
                    log(f"[{i}/{end}] recover Error: {e2}")
        else:
            rec["status"] = "FAIL"
        logf.write(json.dumps(rec, ensure_ascii=False) + "\n"); logf.flush()
        last = rec["attempts"][-1]
        log(f"[{i}/{end}] {rec['status']} {row['guid']} " + json.dumps({k: last.get(k) for k in ('tile_dist', 'frame', 'secs')}))


if __name__ == "__main__":
    main()
