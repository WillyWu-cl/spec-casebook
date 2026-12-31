"""Open Image to Video per locale; print whether it loads and the category error lines. usage: probe_open.py loc..."""
import sys, subprocess, time; sys.path.insert(0,"tools")
import loc_nav; from i2v_lib import *
def adb(*a): return subprocess.run(["adb","-s",SER,*a],capture_output=True,text=True,encoding="utf-8",errors="replace").stdout
for l in sys.argv[1:]:
    t0=adb("shell","date","+'%m-%d %H:%M:%S.000'").strip().strip("'"); ok=loc_nav.go(l,True); time.sleep(1)
    lg=[x[6:14]+" "+x.split(": ",1)[-1][:110] for x in adb("logcat","-d","-T",t0).splitlines() if "queryImageToVideoCategory" in x or "TEMPLATE_CONTENT_LIST_EMPTY" in x and "error" in x]
    print(time.strftime("%T"),l,"ok" if ok else "FAILED",[n["text"] for n in Device(SER).dump() if n["text"]][:12],lg,flush=True)
