# Push run helper: joins a language's screenshots side by side for looking. Usage: python sheet.py <run dir> <out.png> <crop height or 0> <name> [<name> ...]
import os, sys
from PIL import Image
run, out, h = sys.argv[1], sys.argv[2], int(sys.argv[3]); ims = []
for n in sys.argv[4:]:
    im = Image.open(os.path.join(run, 'screenshots', n + '.png')).convert('RGB')
    if h: im = im.crop((0, 0, im.width, h))
    ims.append(im.resize((432, im.height * 432 // im.width)))
w = Image.new('RGB', (440 * len(ims), max(i.height for i in ims)), 'white')
for i, m in enumerate(ims): w.paste(m, (i * 440, 0))
w.save(out)
