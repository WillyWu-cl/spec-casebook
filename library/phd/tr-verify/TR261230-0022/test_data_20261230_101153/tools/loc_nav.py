"""Set the app locale, relaunch and open Image to Video > Templates. Locale independent.
usage: python tools/loc_nav.py <locale|""> [seeall]
"""
import sys, time, subprocess
sys.path.insert(0, "tools")
from i2v_lib import Device, SER, node, shot

PKG = "com.cyberlink.photodirector"
RTL = ("ar", "fa", "iw", "he", "ur")


def adb(*a):
    return subprocess.run(["adb", "-s", SER, *a], capture_output=True, text=True).stdout


def go(loc, seeall=False):
    d = Device(SER)
    adb("shell", "cmd", "locale", "set-app-locales", PKG, "--locales", loc)
    adb("shell", "am", "force-stop", PKG)
    adb("shell", "monkey", "-p", PKG, "-c", "android.intent.category.LAUNCHER", "1")
    rtl = loc.split("-")[0] in RTL
    blind_tab = False
    for i in range(40):
        time.sleep(1.5)
        f = d.focus()
        if "ImageToVideoActivity" in f:
            break
        if PKG not in f:   # app not in front (backed out / still starting): relaunch, never press back on the launcher
            adb("shell", "monkey", "-p", PKG, "-c", "android.intent.category.LAUNCHER", "1"); time.sleep(3); continue
        ns = d.dump()
        if not ns:         # dump failed (splash, or Home's animated banner starves the a11y root): never treat as a state
            if "LauncherActivity" in f and i >= 2:
                if not blind_tab:   # Home: bottom bar slot 2 = AI Videos (mirrored for RTL)
                    d.tap(int(1080 * (0.625 if rtl else 0.375)), 2120); blind_tab = True; time.sleep(4)
                else:               # AI Videos page: first card (top row, leading side) = Image to Video
                    d.tap(int(1080 * (0.725 if rtl else 0.275)), 640); blind_tab = False; time.sleep(5)
            continue
        ids = {n["id"] for n in ns}
        if "launcher_campaign_title" in ids or "subscribe_btn" in ids or any("close" in x.lower() for x in ids if x):
            d.back(); continue
        vids = [n for n in ns if n["id"] == "ai_videos_item_image"]
        if vids:   # AI Videos tab: Image to Video is the first card (top row, leading side)
            top = min(n["cy"] for n in vids)
            row = sorted([n for n in vids if abs(n["cy"] - top) < 60], key=lambda n: -n["cx"] if rtl else n["cx"])
            d.tap(row[0]["cx"], row[0]["cy"]); time.sleep(4); continue
        tabs = [n for n in ns if n["id"] == "tabText"]
        if tabs:   # bottom bar: Home, AI Videos, AI Photos, Mine
            t = sorted(tabs, key=lambda n: -n["cx"] if rtl else n["cx"])[1]
            d.tap(t["cx"], t["cy"]); time.sleep(3); continue
        if i >= 3:         # let the splash screen finish before treating the screen as an unknown overlay
            d.back()
    else:
        return False
    for i in range(8):
        b = node(d.dump(), "try_continue_btn")
        if not b: break
        d.tap(b["cx"], b["cy"]); time.sleep(2)
    tabs = sorted([n for n in d.dump() if n["text"] and 225 < n["cy"] < 360 and n["y1"] > 225],
                  key=lambda n: -n["cx"] if rtl else n["cx"])
    if len(tabs) >= 2:
        d.tap(tabs[1]["cx"], tabs[1]["cy"]); time.sleep(3)      # Templates
    if seeall:
        b = node(d.dump(), "image_to_video_go_template_selector_btn")
        if not b: return False
        d.tap(b["cx"], b["cy"]); time.sleep(3)
    return True


if __name__ == "__main__":
    ok = go(sys.argv[1], len(sys.argv) > 2)
    print("ok" if ok else "FAILED", Device(SER).focus())
