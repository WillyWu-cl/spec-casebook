#!/bin/bash
# sbs.sh out a b c: look shots side by side
cd $(dirname $0)/../screenshots/look; o=$1; shift; python -c "
from PIL import Image,sys
" 2>/dev/null; python - "$o" "$@" <<'P'
import sys
from PIL import Image
a=[Image.open(f'{n}.jpg') for n in sys.argv[2:]]
w=Image.new('RGB',(sum(i.width+8 for i in a),max(i.height for i in a)),'red');x=0
for i in a: w.paste(i,(x,0)); x+=i.width+8
w.save(sys.argv[1]+'.jpg')
P
