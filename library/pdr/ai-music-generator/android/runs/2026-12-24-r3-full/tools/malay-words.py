#!/usr/bin/env python3
"""Reads one song in 15 s windows as Malay and as Indonesian, to find words only one of them uses (TC-092). Offline, cached Whisper.
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/malay-words.py <song.mp3>"""
import sys, numpy as np, mlx_whisper
from mlx_whisper.audio import load_audio
a = np.array(load_audio(sys.argv[1])); sr = 16000
for s in range(0, int(len(a) / sr) - 7, 10):
    for l in ('ms', 'id'):
        r = mlx_whisper.transcribe(a[s * sr:(s + 15) * sr], path_or_hf_repo='mlx-community/whisper-large-v3-turbo', language=l, condition_on_previous_text=False, temperature=0.0)
        g = r['segments']; print(f"{s:>3}s {l} {np.mean([x['avg_logprob'] for x in g]) if g else float('nan'):+.2f} {r['text'].strip()[:230]}", flush=True)
