"""Stack strips a..b into review pages (N per page). usage: sheet_strips.py <catdir> a b [per_page=6]"""
import sys, cv2, numpy as np, os
B, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); per = int(sys.argv[4]) if len(sys.argv) > 4 else 6
os.makedirs(f"{B}/review", exist_ok=True)
for s in range(a, b + 1, per):
    ims = [cv2.imread(f"{B}/strips/{k:04d}.png") for k in range(s, min(b, s + per - 1) + 1)]
    ims = [i for i in ims if i is not None]
    w = max(i.shape[1] for i in ims)
    st = np.vstack([np.pad(i, ((0, 0), (0, w - i.shape[1]), (0, 0)), constant_values=255) for i in ims])
    st = cv2.resize(st, (st.shape[1] * 6 // 10, st.shape[0] * 6 // 10))
    p = f"{B}/review/{s:04d}-{min(b, s+per-1):04d}.png"; cv2.imwrite(p, st); print(p)
