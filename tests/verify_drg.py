from os import environ
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
target = (root / "fizLOGOS-termodynamika.html").as_uri()
edge = Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe")
browser_path = environ.get("FIZLOGOS_BROWSER") or (str(edge) if edge.exists() else None)
shots = environ.get("FIZLOGOS_SHOTS")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_path, headless=True)
    page = browser.new_page(viewport={"width": 1390, "height": 1024})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(target + "#drgania")
    page.locator("#part-tabs button").first.wait_for()
    assert page.title() == "fizLOGOS · Drgania", page.title()
    assert page.locator("#section-title").inner_text() == "Drgania"
    assert page.locator("#sections button").count() == 5
    total = page.evaluate("ORDER.filter(t=>sectionOf(t)==='Drgania').reduce((n,t)=>n+sidesOf(bundles[t]).reduce((m,s)=>m+bundles[t][s].tasks.length,0),0)")
    assert total == 21, total
    assert page.locator("#progress").inner_text() == f"0 / {total} oddanych", page.locator("#progress").inner_text()
    toc = page.locator("#toc .toc-topics > li")
    assert toc.count() == 3
    if shots: page.screenshot(path=f"{shots}/drg-start.png", full_page=True)
    topics = page.evaluate("ORDER.filter(t=>sectionOf(t)==='Drgania')")
    checked = 0
    for t in topics:
        sides = page.evaluate(f"sidesOf(bundles[{t}])")
        for side in sides:
            page.evaluate(f"goTo({t},'{side}',{{scroll:false}})")
            n = page.evaluate(f"bundles[{t}]['{side}'].tasks.length")
            info = page.locator(f'#part-tabs [data-part="{side}"] small').inner_text()
            assert info == f"0/{n} sprawdzone", info
            for j in range(n):
                page.evaluate(f"state.tabs['{t}-{side}']={j};update()")
                task = page.evaluate(f"bundles[{t}]['{side}'].tasks[{j}]")
                panel = page.locator(f'.panel[data-side="{side}"]')
                if task.get("correct"):
                    for i, ch in enumerate(task["correct"]):
                        panel.locator(f'input[name="{side}-{i}"][value="{ch}"]').check()
                elif task["fields"]:
                    for i, f in enumerate(task["fields"]):
                        panel.locator(f'[data-value="{i}"]').fill(str(f["expected"]).replace(".", ","))
                else:
                    panel.locator("[data-note]").fill("Opis rozwiązania.")
                if task.get("drawing"):
                    assert panel.locator(".sketch canvas").count() == 1
                panel.locator('[data-action="check"]').click()
                msg = panel.locator("[data-message]").inner_text()
                if task.get("correct"):
                    assert f"{task['max']}/{task['max']} pkt" in msg, (t, side, j, msg)
                elif task["fields"]:
                    k = len(task["fields"])
                    assert f"{k}/{k} poprawnych" in msg, (t, side, j, msg)
                else:
                    assert "Uzasadnienie zapisane" in msg, msg
                assert "^{" not in page.locator("main").text_content(), (t, side, j)
                checked += 1
            if shots:
                page.evaluate(f"state.tabs['{t}-{side}']=0;update()")
                page.screenshot(path=f"{shots}/drg-{t}-{side}.png", full_page=True)
    assert checked == total, checked
    assert page.locator("#progress").inner_text() == f"{total} / {total} oddanych"
    # typowe błędy i rysunki
    for t, side, j, i, val, frag in ((15,'cke',2,0,"0,981","siły grawitacji"),(15,'cke2',1,1,"3,2","okres"),(16,'cke',1,0,"0,634","5 cm"),(17,'cke',1,0,"14,1","energię kinetyczną"),
                                     (15,'own',1,1,"0,5","ωA zamiast ω²A"),(16,'own',2,1,"19,74","do kwadratu"),(17,'own',1,0,"180","platformy A")):
        page.evaluate(f"goTo({t},'{side}',{{scroll:false}});state.tabs['{t}-{side}']={j};update()")
        panel = page.locator(f'.panel[data-side="{side}"]')
        panel.locator(f'[data-value="{i}"]').fill(val)
        panel.locator('[data-action="check"]').click()
        assert frag in panel.locator("[data-message]").inner_text(), (t, side, panel.locator("[data-message]").inner_text())
    page.evaluate("goTo(15,'cke',{scroll:false});state.tabs['15-cke']=1;update()")
    assert "Wymagania egzaminacyjne 2023–2024" in page.locator('.panel[data-side="cke"]').inner_text()
    page.evaluate("goTo(16,'cke',{scroll:false});state.tabs['16-cke']=1;update()")
    assert "Podstawa programowa 2024" in page.locator('.panel[data-side="cke"] .skill-note small').inner_text()
    imgs = 0
    for t in topics:
        for side in page.evaluate(f"sidesOf(bundles[{t}])"):
            page.evaluate(f"goTo({t},'{side}',{{scroll:false}})")
            for j in range(page.evaluate(f"bundles[{t}]['{side}'].tasks.length")):
                page.evaluate(f"state.tabs['{t}-{side}']={j};update()")
                for im in page.locator("main img").all():
                    if im.is_visible():
                        assert im.evaluate("i=>i.complete&&i.naturalWidth>0"), (t, side, j)
                        imgs += 1
    assert imgs >= 14, imgs
    figs = 0
    for t in topics:
        page.evaluate(f"goTo({t},'theory',{{scroll:false}})")
        box = page.locator("#topic-intro")
        assert box.locator("h4").count() >= 3
        figs += box.locator(".intro-figure svg").count()
        assert "_" not in box.inner_text(), t
        assert "^{" not in box.text_content(), t
        if shots: page.screenshot(path=f"{shots}/drg-{t}-theory.png", full_page=True)
    assert figs == 9, figs
    page.evaluate("goTo(17,'own',{scroll:false})")
    assert "Termodynamika · Temat 1" in page.locator("#next-step").inner_text(), page.locator("#next-step").inner_text()
    page.reload(); page.locator("#part-tabs button").first.wait_for()
    assert page.locator("#progress").inner_text() == f"{total} / {total} oddanych"
    mobile = browser.new_page(viewport={"width": 390, "height": 839})
    mobile.goto(target + "#drgania"); mobile.locator("#part-tabs button").first.wait_for()
    if shots: mobile.screenshot(path=f"{shots}/drg-mobile.png", full_page=True)
    assert not errors, errors
    print(f"OK drgania: {checked} podzadań sprawdzonych kluczem, {imgs} ilustracji, {figs} rysunków teorii")
    browser.close()
