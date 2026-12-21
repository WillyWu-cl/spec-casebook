# guide-scan.py: find the editor's alignment guide lines (orange-red, about RGB 251,90,45, 2-3 px) in a screen recording.
# Usage: python -I tools/guide-scan.py <recording.mp4> [fps]
# Samples the video at fps (default 10), and per frame prints the time and the rows / columns where a guide-coloured
# line runs across at least ~120 px (a frame-sized guide) (rows over x 60-1020, columns over y 300-1900, 1080x2400 frames).
# Serves TC-110 - TC-114 (photo alignment inside a frame) of the R1 run.
import sys, subprocess, tempfile, glob, os
import numpy as np
from PIL import Image
video = sys.argv[1]; fps = sys.argv[2] if len(sys.argv) > 2 else '10'
tmp = tempfile.mkdtemp()
subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', video, '-vf', 'fps=' + fps, os.path.join(tmp, 'f-%04d.png')], check=True)
hits = 0
for i, f in enumerate(sorted(glob.glob(os.path.join(tmp, 'f-*.png')))):
    a = np.asarray(Image.open(f).convert('RGB')).astype(int)
    r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    m = (r > 215) & (g > 55) & (g < 130) & (b < 85)
    rows = np.where(m[:, 60:1020].mean(axis=1) > 0.12)[0]
    cols = np.where(m[300:1900, :].mean(axis=0) > 0.07)[0]
    if len(rows) or len(cols):
        hits += 1
        print(f't={i/float(fps):.1f}s rows={list(rows)[:6]} cols={list(cols)[:6]}')
print('frames with a guide:', hits, 'of', i + 1)
