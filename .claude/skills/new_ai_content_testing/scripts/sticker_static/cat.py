"""Select a Static Sticker category chip by name (env CATEGORY or argv[1]).
Assumes the static sticker sheet is open. Expands it, rewinds the chip strip
to the start, then pages right until the chip is fully visible and taps it."""
import sys, os, time
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from uiauto import Device


def chips(d):
    n = d.dump()
    return n, [x for x in n if x["id"] == "categoryName"]


def expand(d):
    n = d.dump()
    bs = [x for x in n if x["id"] == "bottomSheet"]
    if bs and bs[0]["y1"] > 600:
        d.swipe(540, bs[0]["y1"] + 50, 540, 300, 500); time.sleep(1.2)


def select_category(d, name):
    expand(d)
    n, c = chips(d)
    y = c[0]["cy"]
    for _ in range(8):  # rewind
        d.swipe(250, y, 950, y, 300); time.sleep(0.5)
    for _ in range(15):
        n, c = chips(d)
        hit = [x for x in c if x["text"] == name]
        if hit and hit[0]["x1"] > 5 and hit[0]["x2"] < 1075:
            d.tap(hit[0]["cx"], hit[0]["cy"]); time.sleep(2.5)
            return True
        d.swipe(800, y, 400, y, 500); time.sleep(0.9)
    return False


def enter_room(d):
    """From PhotoDirector Home: Edit > first photo of the remembered album
    (Pictures/grey canvas) > Sticker > Static Stickers."""
    def find(pred, tries=8, wait=1.0):
        for _ in range(tries):
            n = d.dump()
            h = [x for x in n if pred(x)]
            if h:
                return h[0]
            time.sleep(wait)
        return None
    e = find(lambda x: x["id"] == "launcherMainFunctionIconText1")
    if not e:
        raise RuntimeError("not on Home")
    d.tap(e["cx"], e["cy"]); time.sleep(2.5)
    p = find(lambda x: x["id"] == "photoItemImage")
    d.tap(p["cx"], p["cy"]); time.sleep(4)
    c = find(lambda x: x["id"] == "xpromote_close_btn", tries=1)
    if c:
        d.tap(c["cx"], c["cy"]); time.sleep(1)
    for _ in range(4):
        n = d.dump()
        s = [x for x in n if x["id"] == "toolbar_tool_name" and x["text"] == "Sticker"]
        if s and s[0]["x1"] > 5 and s[0]["x2"] < 1075:
            d.tap(s[0]["cx"], s[0]["cy"] - 40); break
        d.swipe(900, 1970, 400, 1970, 500); time.sleep(1.2)
    else:
        raise RuntimeError("Sticker tool not found")
    st = find(lambda x: x["id"] == "toolbar_tool_name" and x["text"] == "Static Stickers")
    d.tap(st["cx"], st["cy"] - 40); time.sleep(3)
    if not find(lambda x: x["id"] == "bottomSheet"):
        raise RuntimeError("static sticker sheet did not open")


if __name__ == "__main__":
    d = Device(os.environ.get("ADB_SERIAL", "R5CX30YHZHV"))
    if len(sys.argv) > 2 and sys.argv[2] == "enter":
        enter_room(d)
    name = sys.argv[1] if len(sys.argv) > 1 else os.environ["CATEGORY"]
    print("selected", name, select_category(d, name))
