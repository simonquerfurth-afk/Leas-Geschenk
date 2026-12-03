import sys; from PIL import Image; import numpy as np
src,dst,chk=sys.argv[1:4]
im=Image.open(src).convert('RGBA'); w=Image.new('RGBA',im.size,(255,255,255,255)); w.alpha_composite(im)
g=np.array(w.convert('L')).astype(float); alpha=np.clip((250-g)/(250-30)*255,0,255)
ys,xs=np.where(alpha>40); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
pad=int(0.015*(x1-x0)); x0=max(0,x0-pad);y0=max(0,y0-pad);x1=min(g.shape[1],x1+pad+1);y1=min(g.shape[0],y1+pad+1)
al=alpha[y0:y1,x0:x1].astype(np.uint8); out=np.zeros(al.shape+(4,),np.uint8); out[...,0]=46;out[...,1]=33;out[...,2]=24;out[...,3]=al
o=Image.fromarray(out,'RGBA'); o=o.resize((1400,round(o.height*1400/o.width)),Image.LANCZOS); o.save(dst,quality=88,method=6)
bg=Image.new('RGBA',o.size,(242,229,199,255)); bg.alpha_composite(o); bg.convert('RGB').resize((600,round(600*o.height/o.width))).save(chk); print(dst,o.size)
