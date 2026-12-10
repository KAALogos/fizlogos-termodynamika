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
    page.goto(target + "#elektrostatyka")
    page.locator("#part-tabs button").first.wait_for()
    assert page.title() == "fizLOGOS · Elektrostatyka", page.title()
    assert page.locator("#section-title").inner_text() == "Elektrostatyka"
    assert page.locator("#sections button").count() == 7
    total = page.evaluate("ORDER.filter(t=>sectionOf(t)==='Elektrostatyka').reduce((n,t)=>n+sidesOf(bundles[t]).reduce((m,s)=>m+bundles[t][s].tasks.length,0),0)")
    assert total == 18, total
    assert page.locator("#progress").inner_text() == f"0 / {total} oddanych", page.locator("#progress").inner_text()
    toc = page.locator("#toc .toc-topics > li")
    assert toc.count() == 3
    if shots: page.screenshot(path=f"{shots}/el-start.png", full_page=True)
    topics = page.evaluate("ORDER.filter(t=>sectionOf(t)==='Elektrostatyka')")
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
                page.screenshot(path=f"{shots}/el-{t}-{side}.png", full_page=True)
    assert checked == total, checked
    assert page.locator("#progress").inner_text() == f"{total} / {total} oddanych"
    # typowe błędy i rysunki
    for t, side, j, i, val, frag in ((18,'cke',1,0,"1,914","odjąć"),(18,'cke2',0,0,"0,5","a√2/2"),(20,'cke',1,0,"104","0,6"),(20,'cke2',1,0,"0,126","pole pod wykresem"),
                                     (18,'own',0,2,"139,844","prostopadłych sił"),(19,'own',1,0,"16","od jej kwadratu"),(20,'own',2,1,"34,641","stałą siłę")):
        page.evaluate(f"goTo({t},'{side}',{{scroll:false}});state.tabs['{t}-{side}']={j};update()")
        panel = page.locator(f'.panel[data-side="{side}"]')
        panel.locator(f'[data-value="{i}"]').fill(val)
        panel.locator('[data-action="check"]').click()
        assert frag in panel.locator("[data-message]").inner_text(), (t, side, panel.locator("[data-message]").inner_text())
    page.evaluate("goTo(18,'cke2',{scroll:false})")
    assert "Wymagania egzaminacyjne 2023–2024" in page.locator('.panel[data-side="cke2"]').inner_text()
    page.evaluate("goTo(18,'cke',{scroll:false})")
    assert "Podstawa" in page.locator('.panel[data-side="cke"]').inner_text()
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
    assert imgs >= 20, imgs
    figs = 0
    for t in topics:
        page.evaluate(f"goTo({t},'theory',{{scroll:false}})")
        box = page.locator("#topic-intro")
        assert box.locator("h4").count() >= 4
        figs += box.locator(".intro-figure svg").count()
        assert "_" not in box.inner_text(), t
        assert "^{" not in box.text_content(), t
        if shots: page.screenshot(path=f"{shots}/el-{t}-theory.png", full_page=True)
    assert figs == 13, figs
    page.evaluate("goTo(3,'own',{scroll:false})")
    assert "Elektrostatyka · Temat 1" in page.locator("#next-step").inner_text(), page.locator("#next-step").inner_text()
    page.evaluate("goTo(18,'cke',{scroll:false})")
    page.reload(); page.locator("#part-tabs button").first.wait_for()
    assert page.locator("#progress").inner_text() == f"{total} / {total} oddanych"
    mobile = browser.new_page(viewport={"width": 390, "height": 839})
    mobile.goto(target + "#elektrostatyka"); mobile.locator("#part-tabs button").first.wait_for()
    if shots: mobile.screenshot(path=f"{shots}/el-mobile.png", full_page=True)
    assert not errors, errors
    print(f"OK elektrostatyka: {checked} podzadań sprawdzonych kluczem, {imgs} ilustracji, {figs} rysunków teorii")
    browser.close()
