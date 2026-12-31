import sys; from PIL import Image,ImageDraw
L=list(map(int,sys.argv[1].split(','))); W=Image.new('RGB',(len(L)*330,2*420),'gray'); d=ImageDraw.Draw(W)
for k,i in enumerate(L):
    a=Image.open(f'refs/{i:02d}.png').convert('RGB'); a.thumbnail((320,400)); W.paste(a,(k*330,14))
    b=Image.open(f'outputs/{i:02d}_result.png').convert('RGB').crop((0,239,1080,2110)); 
    bb=b.convert('L').point(lambda v:255 if v>34 else 0).getbbox(); b=b.crop(bb); b.thumbnail((320,400)); W.paste(b,(k*330,434)); d.text((k*330,0),str(i),fill='yellow')
W.save(sys.argv[2])
