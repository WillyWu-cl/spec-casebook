#!/bin/bash
# Slide starts of one template card in a recording: slide_interval.sh <mp4> <w:h:x:y crop>
ffmpeg -v error -i "$1" -vf "crop=$2,scale=80:-2,fps=20,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -f null - | awk '/pts_time/{split($0,a,"pts_time:");t=a[2]} /YAVG/{split($0,b,"=");v=b[2]; if(v>2 && !on){ if(last) printf "start %.2f  gap %.2f\n",t,t-last; else printf "start %.2f\n",t; last=t; on=1} else if(v<=2){on=0}}'
