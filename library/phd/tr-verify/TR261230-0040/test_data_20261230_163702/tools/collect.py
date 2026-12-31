import sys; sys.path.insert(0,'tools'); from batch import *
order=[19,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1,18]
ns=d.dump()
a=[n for n in ns if n['id']=='item_area']; d.tap(a[0]['cx'],a[0]['cy']); time.sleep(3)
prev=None
for k,i in enumerate(order):
    for _ in range(8):
        im=cap(); 
        if prev is None or diff(im,prev)>3: break
        time.sleep(.7)
    time.sleep(1.2); im=cap(); im.save(f'outputs/{i:02d}_result.png'); prev=im
    d.swipe(950,1000,130,1000,250); time.sleep(1.2)
