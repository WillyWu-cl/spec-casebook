import sys; sys.path.insert(0,'tools'); from batch import *
order=list(map(int,sys.argv[1].split(','))); sx=int(sys.argv[2]); sy=int(sys.argv[3]); right=len(sys.argv)>4
d.tap(sx,sy); time.sleep(2); prev=None
for i in order:
    t=time.time()
    while time.time()-t<9:
        im=cap(); c=im.crop((60,560,300,700))
        if max(ImageStat.Stat(c).stddev)>2.5 and (prev is None or diff(im,prev)>3): break
        time.sleep(.5)
    time.sleep(.6); im=cap(); im.save(f'outputs/{i:02d}_result.png'); prev=im; print(i,round(time.time()-t,1),end=' ',flush=True)
    d.swipe(*((130,1000,950,1000) if right else (950,1000,130,1000)),250); time.sleep(.8)
