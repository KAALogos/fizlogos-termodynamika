import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
out = Path(sys.argv[1]); out.mkdir(exist_ok=True)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=edge, headless=True)
    pg = b.new_page(viewport={"width": 820, "height": 400}, device_scale_factor=1.5)
    for f in sys.argv[2:]:
        p = Path(f)
        art = p.read_text("utf8").replace("<svg ", '<svg style="width:100%;height:auto;display:block" ', 1)
        pg.set_content('<body style="margin:0;background:#fff"><div style="width:800px">' + art + '</div></body>')
        pg.locator("div").screenshot(path=str(out / (p.stem + ".png")))
    b.close()
