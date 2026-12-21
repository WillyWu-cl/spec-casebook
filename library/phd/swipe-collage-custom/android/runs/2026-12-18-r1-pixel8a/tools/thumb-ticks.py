# thumb-ticks.py: find when template thumbnails change page in a screen recording.
# Usage: python -I tools/thumb-ticks.py <recording.mp4> <name=x,y,w,h> [name=x,y,w,h ...] [--fps 10] [--thr 6]
# Samples the video at --fps, and for each named region (pixels of the 1080-wide frame) prints the times where the
# mean absolute change from the previous sample exceeds --thr, grouped into ticks (start-end of each slide).
# Serves TC-020 - TC-023 (phd/swipe-collage-custom Android, thumbnail motion). Reads only the file given.
import subprocess, sys
import numpy as np
args = sys.argv[1:]
fps = 10.0; thr = 6.0
if '--fps' in args: i = args.index('--fps'); fps = float(args[i+1]); del args[i:i+2]
if '--thr' in args: i = args.index('--thr'); thr = float(args[i+1]); del args[i:i+2]
video = args[0]; regions = []
for a in args[1:]:
    n, r = a.split('='); regions.append((n, [int(v) for v in r.split(',')]))
W, H = 270, 600  # downscale by 4
cmd = ['ffmpeg', '-v', 'error', '-i', video, '-vf', f'fps={fps},scale={W}:{H},format=gray', '-f', 'rawvideo', '-']
raw = subprocess.run(cmd, capture_output=True).stdout
frames = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
for n, (x, y, w, h) in regions:
    xs, ys, xe, ye = x//4, y//4, (x+w)//4, (y+h)//4
    d = [float(np.abs(frames[k][ys:ye, xs:xe] - frames[k-1][ys:ye, xs:xe]).mean()) for k in range(1, len(frames))]
    ticks = []; cur = None
    for k, v in enumerate(d, start=1):
        t = k / fps
        if v > thr:
            if cur and t - cur[1] <= 1.5 / fps: cur[1] = t
            else:
                cur = [t, t]; ticks.append(cur)
    print(f'{n}: {len(frames)} samples, max diff {max(d):.1f}; ticks (s): ' + ', '.join(f'{a:.1f}-{b:.1f}' for a, b in ticks))
