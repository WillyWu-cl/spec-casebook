#!/usr/bin/env python3
"""Female or male singer, from the features of voice-embed.py. Reference: round 1's 38 songs, each voice confirmed by the user's ear (REQ-004).
First it proves itself on the reference: each language is judged by a model that never heard that language (19 folds). Then it judges other runs.
Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/voice-judge.py <features.npz>
Prints, per layer, the reference accuracy, then per song P(female), its margin and the pieces that agree. Even case numbers were asked as Female."""
import sys, re, warnings, numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.pipeline import make_pipeline
warnings.filterwarnings('ignore')
d = np.load(sys.argv[1]); keys = list(d.keys())
num = lambda k: int(re.search(r'TC-(\d+)', k)[1])
rnd = lambda k: re.search(r'-(r\d)-full', k)[1]
R1 = [k for k in keys if rnd(k) == 'r1' and 68 <= num(k) <= 105]
lang = lambda k: (num(k) - 68) // 2
y = lambda k: int(num(k) % 2 == 0)
def fit(train, L):
    X = np.concatenate([d[k][:, L].astype(np.float32) for k in train]); Y = np.concatenate([[y(k)] * len(d[k]) for k in train])
    W = np.concatenate([[1 / len(d[k])] * len(d[k]) for k in train]); W = W / W.mean()
    m = make_pipeline(StandardScaler(), PCA(60, random_state=0), LogisticRegression(C=0.01, max_iter=2000)); m.fit(X, Y, logisticregression__sample_weight=W); return m
def score(m, k, L): return m.decision_function(d[k][:, L].astype(np.float32))
print('reference songs', len(R1)); S = {}
for L in range(5):
    for g in range(19):
        m = fit([k for k in R1 if lang(k) != g], L)
        for k in R1:
            if lang(k) == g: S.setdefault(k, []).append(score(m, k, L).mean())
    print('layer', L, 'unseen-language accuracy', sum((S[k][L] > 0) == y(k) for k in R1), 'of', len(R1))
A = {k: np.mean(S[k]) for k in R1}
print('all layers together', sum((A[k] > 0) == y(k) for k in R1), 'of', len(R1), '| lowest margin toward the right answer',
      sorted([(round(float(A[k] * (1 if y(k) else -1)), 2), num(k)) for k in R1])[:6])
M = [fit(R1, L) for L in range(5)]
for r in ('r2', 'r3'):
    ks = sorted([k for k in keys if rnd(k) == r], key=num); print('---', r)
    for k in ks:
        s = np.array([score(M[L], k, L) for L in range(5)]); v = s.mean(); pc = (s.mean(0) > 0).mean()
        asked = ('F' if y(k) else 'M') if num(k) < 106 else '?'
        print(num(k), 'asked', asked, 'heard', 'F' if v > 0 else 'M', f'{v:+.2f}', 'layers', ''.join('F' if x > 0 else 'M' for x in s.mean(1)), f'pieces F {pc:.0%}', '' if asked == '?' or (v > 0) == (asked == 'F') else '<<< differs')
