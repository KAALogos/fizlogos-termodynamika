import sys, io, pymupdf as fitz
from PIL import Image
sys.argv=[sys.argv[0]]; import rend2
S=rend2.S
OUT="C:/Users/krzys/Documents/Codex/2026-12-04/projekt-fizlogos-etap-1-p0-acquisition/fizlogos-termodynamika/src/assets/"
JOBS=[("e2506-9","2506",20,0.27,0.30,0.77,0.56),("e2605-7","2605",20,0.60,0.11,0.97,0.335),("e2605-7o","2605",20,0.11,0.43,0.96,0.92),
      ("e-inf15","INF",65,0.14,0.315,0.87,0.46),("e2405-6","2405",17,0.27,0.218,0.77,0.465),
      ("e2406-8","2406",20,0.13,0.59,0.86,0.83),("e2406-8w","2406",21,0.10,0.07,0.89,0.295)]
for name,k,pg,x0,y0,x1,y1 in JOBS:
    p=fitz.open(S[k][0])[pg-1]; r=p.rect
    pix=p.get_pixmap(matrix=fitz.Matrix(3,3),clip=fitz.Rect(r.width*x0,r.height*y0,r.width*x1,r.height*y1),alpha=False)
    im=Image.open(io.BytesIO(pix.tobytes("png"))); im.thumbnail((1400,1000)); im.save(OUT+name+".png",optimize=True); print(name,im.size)
