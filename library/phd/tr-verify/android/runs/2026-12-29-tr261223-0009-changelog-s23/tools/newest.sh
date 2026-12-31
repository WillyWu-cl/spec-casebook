#!/bin/bash
# newest.sh <local name>: pull the newest saved image under DCIM/PhotoDirector and describe it
export MSYS_NO_PATHCONV=1; A="adb -s RFCW2198L7B"
F=$($A shell "find /sdcard/DCIM /sdcard/Pictures -type f \( -iname '*.png' -o -iname '*.jpg' \) -mmin -2 | grep -v tr_ | xargs ls -t 2>/dev/null | head -1" | tr -d '\r'); echo "saved: $F"
[ -n "$F" ] && $A pull "$F" fixtures/$1.${F##*.} >/dev/null && python - fixtures/$1.${F##*.} <<'P'
import sys
from PIL import Image
i=Image.open(sys.argv[1]); print(i.format,i.size,i.mode)
if i.mode=='RGBA':
    a=i.getchannel('A'); w,h=i.size; print('alpha range',a.getextrema(),'bbox',a.getbbox())
i.convert('RGBA').resize((300,int(300*i.size[1]/i.size[0]))).save('screenshots/look/'+sys.argv[1].split('/')[-1].split('.')[0]+'-t.png')
P
