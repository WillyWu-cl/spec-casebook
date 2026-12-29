#!/usr/bin/env python3
"""Prints the words Whisper hears in a song with their times, to quote a line of the lyrics and to judge the language by its words.
Serves TC-068 to TC-119. KF-010: Whisper can write a translation or stock captions; --force hi reads the song as that language.
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/song-words.py [--force ms,id] <song file> [...]"""
import sys, os
os.environ['HF_HUB_OFFLINE'] = '1'
import mlx_whisper
a = sys.argv[1:]; codes = [None]
if a and a[0] == '--force': codes += a[1].split(','); a = a[2:]
for f in a:
    for c in codes:
        r = mlx_whisper.transcribe(f, path_or_hf_repo='mlx-community/whisper-large-v3-turbo', condition_on_previous_text=False, language=c)
        print(f"{os.path.basename(f)} read as {r['language']}{' (forced)' if c else ''}")
        for s in r['segments'][:45 if not c else 8]: print(f"  {s['start']:.0f}-{s['end']:.0f} {s['text'].strip()[:110]}")
