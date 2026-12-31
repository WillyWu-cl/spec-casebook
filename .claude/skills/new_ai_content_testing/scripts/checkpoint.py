#!/usr/bin/env python3
"""Checkpoint / resume for new_ai_content_testing (account switch, token run-out).

Claude's token budget can run out with NO warning, in the middle of a turn.
Anything kept only in the conversation is lost. This tool keeps the state of a
test run on disk so that a new session (any account) can pick it up:

    <outdir>/progress.json   machine state (free-form keys are kept; this tool
                             owns: status, sessions, auto, updated_at, ...)
    <outdir>/journal.jsonl   append-only log of decisions / findings / steps
    <outdir>/RESUME.md       human + agent readable; the block between the
                             AUTO markers is regenerated, the rest is yours

Commands (outdir = the test_data_* folder):
  init   OUTDIR --feature F [--mode template|async_video|sticker_static]
                [--tr TR] [--serial S] [--goal TEXT]
  note   OUTDIR TEXT [--kind decision|finding|step|tooling|verdict]
  next   OUTDIR STEP [STEP ...]          replace the ordered next_steps
  set    OUTDIR key=value [...]          value parsed as JSON if possible
  scan   OUTDIR | --active [--root R]    derive progress from batch logs on
                                         disk, refresh progress.json + RESUME
  pause  OUTDIR [--kill] [--reason TEXT] scan, optionally kill background
                                         batches, status=paused, print handoff
  find   [--root R]                      list running/paused runs
  resume OUTDIR [--session-note TEXT]    print everything a new session
                                         needs, status=running
  done   OUTDIR                          status=done

Cheap by design (no adb, no images) so it can be called after every step and
from a Stop hook.

Works on Windows and macOS/Linux. The root that `find` / `scan --active`
search is $NEW_AI_CONTENT_ROOT, else D:/ai_test on Windows and ~/ai_test
elsewhere (or pass --root).
"""
import argparse
import glob
import json
import os
import re
import signal
import subprocess
import sys
import time

IS_WIN = os.name == "nt"
ROOT_DEFAULT = (os.environ.get("NEW_AI_CONTENT_ROOT")
                or ("D:/ai_test" if IS_WIN else os.path.expanduser("~/ai_test"))).replace("\\", "/")
PY_CMD = "python" if IS_WIN else "python3"  # how RESUME.md tells the next session to run us
SKILL_SCRIPTS = os.path.dirname(os.path.abspath(__file__)).replace("\\", "/")
BATCH_SCRIPTS = ("batch_apply.py", "batch_generate.py", "enum_tiles.py",
                 "enumerate_items.py", "run_all.sh", "run_redo.sh", "collect.py")
A_BEGIN = "<!-- AUTO:BEGIN (checkpoint.py regenerates this block; do not edit) -->"
A_END = "<!-- AUTO:END -->"


def now():
    return time.strftime("%Y-%m-%dT%H:%M:%S%z")


def hhmm(ts):
    return time.strftime("%m-%d %H:%M", time.localtime(ts)) if ts else "-"


def norm(p):
    return os.path.abspath(p).replace("\\", "/")


# ---------------------------------------------------------------- files
def load_progress(out):
    p = os.path.join(out, "progress.json")
    if os.path.exists(p):
        try:
            return json.load(open(p, encoding="utf-8"))
        except Exception as e:  # never destroy a half-written file silently
            os.replace(p, p + ".corrupt_%d" % int(time.time()))
            print("WARN progress.json unreadable (%s), moved aside" % e)
    return {"skill": "new_ai_content_testing"}


def save_progress(out, prog):
    prog["updated_at"] = now()
    p = os.path.join(out, "progress.json")
    tmp = p + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(prog, f, indent=1, ensure_ascii=False)
    os.replace(tmp, p)  # atomic: a kill mid-write never leaves a broken file


def journal(out, kind, text):
    with open(os.path.join(out, "journal.jsonl"), "a", encoding="utf-8") as f:
        f.write(json.dumps({"t": now(), "kind": kind, "text": text},
                           ensure_ascii=False) + "\n")


def read_journal(out):
    p = os.path.join(out, "journal.jsonl")
    if not os.path.exists(p):
        return []
    rows = []
    for line in open(p, encoding="utf-8"):
        try:
            rows.append(json.loads(line))
        except Exception:
            pass
    return rows


def read_jsonl_last_per(path, key):
    last = {}
    if not os.path.exists(path):
        return last
    for line in open(path, encoding="utf-8"):
        try:
            r = json.loads(line)
        except Exception:
            continue  # a kill mid-line leaves a partial last line
        if key in r:
            last[r[key]] = r
    return last


# ---------------------------------------------------------------- scan
def _ps_procs(kill=False):
    """List (or kill) batch processes. Claude's own shell wrappers
    (shell-snapshots) are listed only when killing; this tool never matches itself."""
    return _win_procs(kill) if IS_WIN else _posix_procs(kill)


def _posix_procs(kill=False):
    """macOS / Linux: same rules as _win_procs, read from `ps`."""
    pat = re.compile("|".join(re.escape(s) for s in BATCH_SCRIPTS))
    r = subprocess.run(["ps", "-axo", "pid=,command="], capture_output=True, text=True, timeout=30)
    me = {os.getpid(), os.getppid()}
    out = []
    for line in r.stdout.splitlines():
        parts = line.strip().split(None, 1)
        if len(parts) < 2 or not parts[0].isdigit():
            continue
        pid, cl = int(parts[0]), parts[1]
        if pid in me or not pat.search(cl) or re.search(r"checkpoint[.]py", cl):
            continue
        exe = os.path.basename(cl.split()[0])
        if not kill and ("shell-snapshots" in cl or not re.match(r"(python|bash|sh|zsh)", exe, re.I)):
            continue
        out.append({"pid": pid, "cmd": cl.strip()[:200]})
    if kill:
        for p in out:
            try:
                os.kill(p["pid"], signal.SIGTERM)
            except ProcessLookupError:
                pass
        time.sleep(1)
        for p in out:
            try:
                os.kill(p["pid"], signal.SIGKILL)
            except (ProcessLookupError, PermissionError):
                pass
    return out


def _win_procs(kill=False):
    pat = "|".join(re.escape(s) for s in BATCH_SCRIPTS)
    flt = ("$_.CommandLine -match '@PAT@' -and $_.CommandLine -notmatch "
           "'checkpoint[.]py|Get-CimInstance'").replace("@PAT@", pat)
    if not kill:
        flt += " -and $_.CommandLine -notmatch 'shell-snapshots' -and $_.Name -match 'python|bash|sh.exe'"
    act = ("Stop-Process -Id $_.ProcessId -Force; '{0}|||{1}' -f $_.ProcessId, $_.Name" if kill
           else "'{0}|||{1}' -f $_.ProcessId, $_.CommandLine")
    cmd = "Get-CimInstance Win32_Process | ? { %s } | %% { %s }" % (flt, act)
    r = subprocess.run(["powershell", "-NoProfile", "-Command", cmd],
                       capture_output=True, text=True, timeout=30)
    out = []
    for line in r.stdout.splitlines():
        if "|||" in line:
            pid, cl = line.split("|||", 1)
            out.append({"pid": int(pid), "cmd": cl.strip()[:200]})
    return out


def running_batches():
    """Background batch processes still alive on this PC (survive a session end)."""
    try:
        return _ps_procs()
    except Exception as e:
        return [{"pid": None, "cmd": "process check failed: %s" % e}]


def compress(nums):
    nums = sorted(nums)
    out, i = [], 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
            j += 1
        out.append(str(nums[i]) if i == j else "%d-%d" % (nums[i], nums[j]))
        i = j + 1
    return ",".join(out)


def scan_sticker_cat(cdir):
    cat = os.path.basename(cdir)[4:]
    info = {"category": cat}
    mp = os.path.join(cdir, "app_map.json")
    if not os.path.exists(mp):
        info["stage"] = "not_enumerated"
        return info
    try:
        amap = json.load(open(mp, encoding="utf-8"))
    except Exception:
        info["stage"] = "app_map_unreadable"
        return info
    want = sorted({r["app_idx"] for r in amap if r.get("app_idx")})
    info["mapped"] = len(want)
    info["manual_map"] = bool(any(r.get("manual") for r in amap)) or \
        os.path.exists(os.path.join(cdir, "app_map_auto.json"))
    last = read_jsonl_last_per(os.path.join(cdir, "batch_log.jsonl"), "app_idx")
    done = [i for i in want if i in last]
    fail = [i for i in want if i in last and last[i].get("status") == "FAIL"]
    remain = [i for i in want if i not in last]
    info.update(applied=len(done), batch_fail=compress(fail) or None,
                remaining=compress(remain) or None)
    if remain:
        tail_contig = remain == [i for i in want if i >= remain[0]]
        info["resume_env"] = ("START_IDX=%d" % remain[0]) if tail_contig \
            else ("ONLY_IDX=%s" % ",".join(map(str, remain)))
    vp = os.path.join(cdir, "visual_verdicts.json")
    if os.path.exists(vp):
        try:
            vv = json.load(open(vp, encoding="utf-8"))
            cnt = {}
            for v in vv.values():
                cnt[v.get("verdict", "?")] = cnt.get(v.get("verdict", "?"), 0) + 1
            info["verdicts"] = cnt
            reviewed = {int(k) for k, v in vv.items() if k.isdigit()
                        and v.get("verdict") not in (None, "PENDING")}
            nr = [i for i in done if i not in reviewed]
            info["not_eye_reviewed"] = compress(nr) or None
        except Exception:
            info["verdicts"] = "unreadable"
    else:
        info["not_eye_reviewed"] = compress(done) or None
    info["stage"] = ("batch_pending" if not done else
                     "batch_partial" if remain else
                     "eye_review_pending" if info.get("not_eye_reviewed") else
                     "category_done")
    lg = os.path.join(cdir, "batch_log.jsonl")
    info["last_write"] = hhmm(os.path.getmtime(lg)) if os.path.exists(lg) else "-"
    return info


def scan_templates(out):
    res = {}
    for f in sorted(glob.glob(os.path.join(out, "batch_*.json"))):
        try:
            recs = json.load(open(f, encoding="utf-8"))
        except Exception:
            continue
        if not isinstance(recs, list):
            continue
        last = {}
        for r in recs:
            last[r.get("item")] = r
        ok = [r for r in last.values() if r.get("status") == "success"]
        bad = [r for r in last.values() if r.get("status") != "success"]
        grp = recs[0].get("group") if recs else os.path.basename(f)
        g = {"log": os.path.basename(f), "attempted": len(last),
             "success": len(ok), "failed": [r.get("item") for r in bad],
             "max_index": max((r.get("index", 0) for r in last.values()), default=0),
             "last_write": hhmm(os.path.getmtime(f))}
        sj = os.path.join(out, "styles.json")
        if os.path.exists(sj):
            try:
                items = json.load(open(sj, encoding="utf-8")).get(grp, [])
                g["total"] = len(items)
                okn = {r.get("item") for r in ok}
                rem = [i for i, n in enumerate(items, 1) if n not in okn]
                g["remaining"] = compress(rem) or None
                g["resume_env"] = ("START_IDX=%d" % rem[0]) if rem else None
            except Exception:
                pass
        res[grp] = g
    sub = os.path.join(out, "submit_log.jsonl")
    if os.path.exists(sub):
        n = sum(1 for _ in open(sub, encoding="utf-8"))
        res["_async_submit_log"] = {"submitted_rows": n,
                                    "last_write": hhmm(os.path.getmtime(sub))}
    return res


def scan(out):
    prog = load_progress(out)
    auto = {"scanned_at": now()}
    cats = sorted(glob.glob(os.path.join(out, "cat_*")))
    cats = [c for c in cats if os.path.isdir(c)]
    if cats:
        auto["sticker_categories"] = [scan_sticker_cat(c) for c in cats]
    t = scan_templates(out)
    if t:
        auto["template_groups"] = t
    auto["result_json"] = os.path.exists(os.path.join(out, "result.json"))
    logs = [p for p in glob.glob(os.path.join(out, "*.log"))]
    if logs:
        newest = max(logs, key=os.path.getmtime)
        auto["newest_log"] = {"file": os.path.basename(newest),
                              "mtime": hhmm(os.path.getmtime(newest)),
                              "tail": tail(newest, 4)}
    auto["background_processes"] = running_batches()
    prog["auto"] = auto
    save_progress(out, prog)
    render_resume(out, prog)
    return prog


def tail(path, n):
    try:
        with open(path, "rb") as f:
            f.seek(0, 2)
            f.seek(max(0, f.tell() - 4000))
            lines = f.read().decode("utf-8", "replace").splitlines()
        return [l[:160] for l in lines[-n:]]
    except Exception:
        return []


# ---------------------------------------------------------------- RESUME.md
def handoff_prompt(out):
    return ("/new_ai_content_testing 接續 %s 的測試（先讀 RESUME.md 與 progress.json，"
            "跑 checkpoint.py resume）" % norm(out))


def render_auto(out, prog):
    L = [A_BEGIN, "",
         "## ▶ 接續資訊（自動產生 %s）" % prog.get("updated_at", ""),
         "",
         "- **status**: `%s`　feature: %s　mode: %s　TR: %s" % (
             prog.get("status"), prog.get("feature", "-"), prog.get("mode", "-"),
             prog.get("tr", "-")),
         "- device: `%s`" % (prog.get("device") or {}).get("serial", "-"),
         "- 換帳號後，在新 session 貼上：", "",
         "  ```", "  " + handoff_prompt(out), "  ```", "",
         "  然後先執行：", "",
         "  ```bash",
         "  %s %s/checkpoint.py resume %s" % (PY_CMD, SKILL_SCRIPTS, norm(out)),
         "  ```", ""]
    if prog.get("pause_reason"):
        L.append("- 暫停原因：%s" % prog["pause_reason"])
    ns = prog.get("next_steps") or []
    L.append("")
    L.append("### 下一步（依序）")
    L += ["%d. %s" % (i, s) for i, s in enumerate(ns, 1)] or ["（未設定 — 用 `checkpoint.py next` 寫入）"]
    a = prog.get("auto") or {}
    if a.get("sticker_categories"):
        L += ["", "### 分類進度（由 batch_log / visual_verdicts 推得）", "",
              "| 分類 | stage | mapped | applied | 剩餘 | 續跑 env | 未肉眼審查 | verdicts | 最後寫入 |",
              "|---|---|---|---|---|---|---|---|---|"]
        for c in a["sticker_categories"]:
            L.append("| %s | %s | %s | %s | %s | %s | %s | %s | %s |" % (
                c["category"], c.get("stage"), c.get("mapped", "-"),
                c.get("applied", "-"), c.get("remaining") or "-",
                c.get("resume_env") or "-", c.get("not_eye_reviewed") or "-",
                json.dumps(c.get("verdicts"), ensure_ascii=False) if c.get("verdicts") else "-",
                c.get("last_write", "-")))
    if a.get("template_groups"):
        L += ["", "### 模板批次進度", ""]
        for g, v in a["template_groups"].items():
            L.append("- **%s**: %s" % (g, json.dumps(v, ensure_ascii=False)))
    bp = a.get("background_processes") or []
    L += ["", "### 背景程序（掃描當下）", ""]
    L += ["- pid %s: `%s`" % (p["pid"], p["cmd"]) for p in bp] or ["- 無"]
    if a.get("newest_log"):
        nl = a["newest_log"]
        L += ["", "最新 log `%s`（%s）尾端：" % (nl["file"], nl["mtime"]), "", "```"] + \
            nl["tail"] + ["```"]
    j = read_journal(out)
    if j:
        L += ["", "### 最近紀錄（journal.jsonl 最後 15 筆，完整見檔案）", ""]
        for r in j[-15:]:
            L.append("- `%s` [%s] %s" % (r["t"][5:16].replace("T", " "), r["kind"], r["text"]))
    sess = prog.get("sessions") or []
    if sess:
        L += ["", "### Session 交接紀錄", ""]
        for s in sess:
            L.append("- %s %s %s" % (s.get("t", ""), s.get("event", ""), s.get("note", "")))
    L += ["", A_END]
    return "\n".join(L)


def render_resume(out, prog):
    p = os.path.join(out, "RESUME.md")
    body = open(p, encoding="utf-8").read() if os.path.exists(p) else (
        "# RESUME — %s\n\n## 測試目標與使用者驗證規格（原話重點）\n\n%s\n\n"
        "## 目前 FAIL 清單 / 重現實驗與結論\n\n（手寫於此）\n" % (
            prog.get("feature", ""), prog.get("goal", "（手寫於此）")))
    block = render_auto(out, prog)
    if A_BEGIN in body and A_END in body:
        pre = body.split(A_BEGIN)[0]
        post = body.split(A_END, 1)[1]
        body = pre + block + post
    else:  # put the resume block on top so the next session sees it first
        lines = body.split("\n", 1)
        body = lines[0] + "\n\n" + block + "\n" + (lines[1] if len(lines) > 1 else "")
    tmp = p + ".tmp"
    open(tmp, "w", encoding="utf-8").write(body)
    os.replace(tmp, p)


# ---------------------------------------------------------------- commands
def cmd_init(a):
    os.makedirs(a.outdir, exist_ok=True)
    prog = load_progress(a.outdir)
    prog.update({k: v for k, v in {
        "feature": a.feature, "mode": a.mode, "tr": a.tr, "goal": a.goal}.items() if v})
    if a.serial:
        prog["device"] = dict(prog.get("device") or {}, serial=a.serial)
    prog.setdefault("started_at", now())
    prog["status"] = "running"
    prog.setdefault("next_steps", [])
    prog.setdefault("sessions", []).append({"t": now(), "event": "init"})
    journal(a.outdir, "step", "init: %s" % (a.goal or a.feature))
    save_progress(a.outdir, prog)
    render_resume(a.outdir, prog)
    print("checkpoint initialised: %s" % norm(a.outdir))


def touch(out, fn):
    prog = load_progress(out)
    fn(prog)
    save_progress(out, prog)
    render_resume(out, prog)
    return prog


def cmd_note(a):
    journal(a.outdir, a.kind, a.text)
    touch(a.outdir, lambda p: None)
    print("noted")


def cmd_next(a):
    touch(a.outdir, lambda p: p.__setitem__("next_steps", a.steps))
    journal(a.outdir, "step", "next_steps -> " + " | ".join(a.steps))
    print("next_steps set (%d)" % len(a.steps))


def cmd_set(a):
    def f(p):
        for kv in a.pairs:
            k, v = kv.split("=", 1)
            try:
                v = json.loads(v)
            except Exception:
                pass
            p[k] = v
    touch(a.outdir, f)
    print("set", ", ".join(kv.split("=")[0] for kv in a.pairs))


def active_dirs(root):
    out = []
    for p in sorted(glob.glob(os.path.join(root, "test_data_*", "progress.json"))):
        try:
            d = json.load(open(p, encoding="utf-8"))
        except Exception:
            continue
        if d.get("status") in ("running", "paused"):
            out.append((os.path.dirname(p), d))
    return out


def cmd_scan(a):
    dirs = [d for d, _ in active_dirs(a.root)] if a.active else [a.outdir]
    for d in dirs:
        if d:
            scan(d)
            if not a.quiet:
                print("scanned", norm(d))


def kill_batches():
    return ["%s(%s)" % (p["pid"], p["cmd"]) for p in _ps_procs(kill=True)]


def cmd_pause(a):
    if a.kill:
        print("killed pids:", kill_batches() or "none")
    prog = scan(a.outdir)
    reason = a.reason or "account switch / token limit"
    prog["status"] = "paused"
    prog["pause_reason"] = reason
    prog.setdefault("sessions", []).append({"t": now(), "event": "pause", "note": reason})
    save_progress(a.outdir, prog)
    journal(a.outdir, "step", "PAUSE: " + reason)
    render_resume(a.outdir, prog)
    bp = prog["auto"]["background_processes"]
    print("paused: %s" % norm(a.outdir))
    if bp:
        print("NOTE still running in background (they keep writing logs):")
        for p in bp:
            print("  pid %s %s" % (p["pid"], p["cmd"]))
    print("\nHandoff prompt for the next account:\n  " + handoff_prompt(a.outdir))


def cmd_find(a):
    rows = active_dirs(a.root)
    if not rows:
        print("no running/paused runs under %s" % a.root)
        return
    for d, p in rows:
        print("%s  status=%s  feature=%s  tr=%s  updated=%s" % (
            norm(d), p.get("status"), p.get("feature"), p.get("tr"),
            p.get("updated_at", "-")))
        for i, s in enumerate((p.get("next_steps") or [])[:3], 1):
            print("    next %d. %s" % (i, s))


def cmd_resume(a):
    prog = scan(a.outdir)
    prev = prog.get("status")
    prog["status"] = "running"
    prog.pop("pause_reason", None)
    prog.setdefault("sessions", []).append(
        {"t": now(), "event": "resume", "note": "%s (was %s)" % (a.session_note or "", prev)})
    save_progress(a.outdir, prog)
    journal(a.outdir, "step", "RESUME (was %s) %s" % (prev, a.session_note or ""))
    render_resume(a.outdir, prog)
    print(open(os.path.join(a.outdir, "RESUME.md"), encoding="utf-8").read())
    print("\n==== resume checklist ====")
    print("1. adb devices -l  -> expected serial %s" % (prog.get("device") or {}).get("serial"))
    print("2. adb -s <serial> shell \"dumpsys window | grep mCurrentFocus\"  (do NOT assume the screen)")
    bp = prog["auto"]["background_processes"]
    if bp:
        print("3. Background batch STILL RUNNING (pids %s): do not start a second one on the"
              " same device; monitor its log instead." % [p["pid"] for p in bp])
    else:
        print("3. No batch running: restart from the resume_env shown above (it skips done items).")
    print("4. Confirm with the user before continuing; then follow next_steps.")


def cmd_done(a):
    def f(p):
        p["status"] = "done"
        p["finished_at"] = now()
        p.setdefault("sessions", []).append({"t": now(), "event": "done"})
    scan(a.outdir)
    touch(a.outdir, f)
    journal(a.outdir, "step", "DONE")
    print("status=done")


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("init"); s.add_argument("outdir"); s.add_argument("--feature", required=True)
    s.add_argument("--mode", choices=["template", "async_video", "sticker_static"], default="template")
    s.add_argument("--tr"); s.add_argument("--serial"); s.add_argument("--goal"); s.set_defaults(f=cmd_init)
    s = sp.add_parser("note"); s.add_argument("outdir"); s.add_argument("text")
    s.add_argument("--kind", default="step",
                   choices=["decision", "finding", "step", "tooling", "verdict"]); s.set_defaults(f=cmd_note)
    s = sp.add_parser("next"); s.add_argument("outdir"); s.add_argument("steps", nargs="+"); s.set_defaults(f=cmd_next)
    s = sp.add_parser("set"); s.add_argument("outdir"); s.add_argument("pairs", nargs="+"); s.set_defaults(f=cmd_set)
    s = sp.add_parser("scan"); s.add_argument("outdir", nargs="?"); s.add_argument("--active", action="store_true")
    s.add_argument("--root", default=ROOT_DEFAULT); s.add_argument("--quiet", action="store_true"); s.set_defaults(f=cmd_scan)
    s = sp.add_parser("pause"); s.add_argument("outdir"); s.add_argument("--kill", action="store_true")
    s.add_argument("--reason"); s.set_defaults(f=cmd_pause)
    s = sp.add_parser("find"); s.add_argument("--root", default=ROOT_DEFAULT); s.set_defaults(f=cmd_find)
    s = sp.add_parser("resume"); s.add_argument("outdir"); s.add_argument("--session-note"); s.set_defaults(f=cmd_resume)
    s = sp.add_parser("done"); s.add_argument("outdir"); s.set_defaults(f=cmd_done)
    a = ap.parse_args()
    if getattr(a, "outdir", None):
        a.outdir = norm(a.outdir)
        if a.cmd != "init" and not os.path.isdir(a.outdir):
            sys.exit("no such folder: " + a.outdir)
    elif a.cmd == "scan" and not a.active:
        sys.exit("scan needs OUTDIR or --active")
    a.f(a)


if __name__ == "__main__":
    main()
