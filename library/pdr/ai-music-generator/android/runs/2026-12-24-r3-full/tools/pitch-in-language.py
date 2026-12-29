#!/usr/bin/env python3
"""song-check.ts times the words in the language Whisper picks; when it picks the wrong one (Hindi read as English, KF-010) almost no pitch
frame falls inside them. This runs the same check with the words timed in the given language and adds it to files/<name>-metrics.json
as "pitch_<code>". Serves TC-084, TC-085 (and R3-e's Malay rows).
Usage, from the repo root: python3 <run dir>/tools/pitch-in-language.py hi TC-084 [...]"""
import json, os, pathlib, subprocess, sys
run = pathlib.Path(__file__).resolve().parents[1]; code = sys.argv[1]
src = (run.parents[5] / 'scripts/song-check.ts').read_text()
py = src.split('String.raw`', 1)[1].split('\n`;', 1)[0]
old = 'read(audio, word_timestamps=True)'; assert py.count(old) == 1
py = py.replace(old, f'read(audio, word_timestamps=True, language={code!r})')
for n in sys.argv[2:]:
    out = subprocess.run([os.path.expanduser('~/.spec-agent-v2/whisper/venv/bin/python'), '-I', '-B', '-c', py, '{"forced":[],"windows":false}', str(run / f'files/{n}-1.mp3')],
                         stdout=subprocess.PIPE, check=True, env={**os.environ, 'HF_HUB_OFFLINE': '1'}).stdout
    f = run / f'files/{n}-metrics.json'; m = json.loads(f.read_text()); m['pitch_' + code] = json.loads(out)['pitch']
    f.write_text(json.dumps(m) + '\n'); print(n, code, m['pitch_' + code])
