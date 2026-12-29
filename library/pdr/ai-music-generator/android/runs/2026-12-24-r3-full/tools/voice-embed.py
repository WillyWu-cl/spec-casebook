#!/usr/bin/env python3
"""Turns songs into voice features for voice-judge.py (TC-068 to TC-105, TC-114, TC-115): Whisper's audio encoder (cached, offline), hidden
states of five layers averaged over 3 s pieces. No text, no verdict. One process at a time (8 GB Mac).
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/voice-embed.py <out.npz> <song.mp3> [...]   (keeps what the npz already holds)"""
import sys, os, numpy as np, mlx.core as mx
from mlx_whisper.load_models import load_model
from mlx_whisper.audio import load_audio, log_mel_spectrogram, pad_or_trim, N_SAMPLES
out, songs = sys.argv[1], sys.argv[2:]
have = dict(np.load(out)) if os.path.exists(out) else {}
m = load_model('mlx-community/whisper-large-v3-turbo', dtype=mx.float16); e = m.encoder
LAYERS = [4, 8, 12, 16, 24]
import mlx.nn as nn
def states(mel):
    x = nn.gelu(e.conv1(mel)); x = nn.gelu(e.conv2(x)); x = x + e._positional_embedding.astype(x.dtype); got = []
    for i, b in enumerate(e.blocks):
        x, _, _ = b(x)
        if i in LAYERS: got.append(x)
    r = mx.stack(got, 1)[0]; mx.eval(r); return np.array(r.astype(mx.float32))          # layers, 1500, dim
for f in songs:
    key = '/'.join(os.path.abspath(f).split('/')[-3:])
    if key in have: continue
    a = np.array(load_audio(f)); rows = []
    for s in range(0, len(a), N_SAMPLES):
        n = min(N_SAMPLES, len(a) - s)
        if n < 3 * 16000: break
        mel = log_mel_spectrogram(pad_or_trim(mx.array(a[s:s + n])), n_mels=m.dims.n_mels)
        h = states(mel[None].astype(mx.float16))
        for k in range(0, n // 48000): rows.append(h[:, k * 150:(k + 1) * 150].mean(1))
    have[key] = np.stack(rows).astype(np.float16); print(key, have[key].shape, flush=True); np.savez_compressed(out, **have) if len(have) % 10 == 0 else None
np.savez_compressed(out, **have)
