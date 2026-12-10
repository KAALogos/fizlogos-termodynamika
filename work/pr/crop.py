import sys, io, pymupdf as fitz
from PIL import Image
sys.argv=[sys.argv[0]]; import rend2
S=rend2.S
OUT="C:/Users/krzys/Documents/Codex/2026-12-04/projekt-fizlogos-etap-1-p0-acquisition/fizlogos-termodynamika/src/assets/"
def get(k,pg,x0,y0,x1,y1):
    p=fitz.open(S[k][0])[pg-1]; r=p.rect
    pix=p.get_pixmap(matrix=fitz.Matrix(3,3),clip=fitz.Rect(r.width*x0,r.height*y0,r.width*x1,r.height*y1),alpha=False)
    return Image.open(io.BytesIO(pix.tobytes("png")))
def save(im,name):
    im.thumbnail((1400,1000)); im.save(OUT+name+".png",optimize=True); print(name,im.size)
# styczeń 2026 z7: wykres + schemat obok siebie
g=get("2601",16,0.09,0.352,0.90,0.632); s=get("2601",16,0.665,0.12,0.975,0.275)
c=Image.new("RGB",(g.width+s.width+40,max(g.height,s.height)),"white"); c.paste(g,(0,0)); c.paste(s,(g.width+40,0)); save(c,"p2601-7")
JOBS=[("p2506-8","2506",19,0.13,0.222,0.81,0.43),("p2606-8","2606",20,0.27,0.27,0.74,0.44),
      ("p-inf17","INF",72,0.18,0.195,0.83,0.41),("p-inf17w","INF",72,0.07,0.585,0.94,0.915),
      ("p-inf18","INF",78,0.22,0.385,0.78,0.585),("p-inf19","INF",83,0.13,0.20,0.86,0.598),
      ("p-inf20","INF",84,0.115,0.29,0.88,0.48),("p-inf20d","INF",85,0.12,0.62,0.91,0.795)]
for name,k,pg,*box in JOBS: save(get(k,pg,*box),name)
