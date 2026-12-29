#!/usr/bin/env python3
"""Tells which song file is heard in a stretch of a screen recording, and from which second (waveform correlation).
Serves TC-123, TC-125. Usage: ~/.spec-agent-v2/whisper/venv/bin/python <run dir>/tools/which-song.py <recording> <start s> <length s> <song.mp3> [...]"""
import sys,subprocess,numpy as np
def load(f,ss=None,t=None):
    c=['ffmpeg','-v','error']+(['-ss',str(ss)] if ss is not None else [])+(['-t',str(t)] if t else [])+['-i',f,'-ac','1','-ar','8000','-f','f32le','-']
    return np.frombuffer(subprocess.run(c,capture_output=True).stdout,np.float32)
rec,ss,t=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
q=load(rec,ss,t); q=q-q.mean()
for f in sys.argv[4:]:
    s=load(f); n=len(s)+len(q); c=np.fft.irfft(np.fft.rfft(s,n)*np.conj(np.fft.rfft(q,n)),n)[:len(s)-len(q)]
    e=np.convolve(s*s,np.ones(1),'same'); cs=np.concatenate([[0],np.cumsum(e)]); en=np.sqrt(np.maximum(cs[len(q):len(q)+len(c)]-cs[:len(c)],1e-9))
    r=c/(en*np.linalg.norm(q)); i=int(r.argmax()); print(f"{f.split('/')[-1][:22]} r={r[i]:.3f} at {i/8000:.2f}s")
