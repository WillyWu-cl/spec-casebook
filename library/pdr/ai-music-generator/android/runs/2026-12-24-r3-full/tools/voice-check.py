#!/usr/bin/env python3
"""Female or male singer of a generated song, decided offline (TC-068 to TC-105, TC-114, TC-115; user 2026-12-24: the agent decides this itself).
Two judges (tools/voice-model.npz) on the features of voice-embed.py. `song` learned round 1's 38 songs, whose voices the user confirmed by ear
(REQ-004): 38 of 38 right on languages it had not heard. `speech` learned only spoken voices of known sex, never a song: at layer 12 it puts the
songs of each round in perfect order; only its cut-off comes from round 1. Music without a singer reads as male-ish, so singing must be shown
first (the words, tools/sound-class.swift). A verdict needs all three figures to agree and be clear; else `unclear`: listen or ask.
Features must come from voice-embed.py: the same encoder stopped early gave other figures (cause not found). Only for this generator's songs.
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/voice-check.py [--features <kept.npz>] <song.mp3> [...]"""
import sys, os, subprocess, tempfile, numpy as np
here = os.path.dirname(os.path.abspath(__file__)); P = np.load(here + '/voice-model.npz'); a = sys.argv[1:]
npz = a[1] if a[:1] == ['--features'] else tempfile.mkdtemp() + '/f.npz'
songs = a[2:] if a[:1] == ['--features'] else a
subprocess.run([sys.executable, here + '/voice-embed.py', npz, *songs], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
d = np.load(npz)
for f in songs:
    x = d['/'.join(os.path.abspath(f).split('/')[-3:])].astype(np.float32)
    v = [float((x[:, L] @ P[n]).mean() + P[n + '_b']) for n, L in (('song12', 2), ('song16', 3), ('speech12', 2))]
    clear = abs(v[0]) > 1 and abs(v[1]) > 1.05 and abs(v[2]) > .25 and len({s > 0 for s in v}) == 1
    print(os.path.basename(f), ('female' if v[0] > 0 else 'male') if clear else 'unclear', 'song %+.2f %+.2f, speech %+.2f' % tuple(v), flush=True)
