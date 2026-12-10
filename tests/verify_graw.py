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
    page.goto(target + "#grawitacja")
    page.locator("#part-tabs button").first.wait_for()
    assert page.title() == "fizLOGOS · Grawitacja", page.title()
    assert page.locator("#section-title").inner_text() == "Grawitacja"
    assert page.locator("#sections button").count() == 4
    assert page.locator("#progress").inner_text() == "0 / 30 oddanych", page.locator("#progress").inner_text()
    toc = page.locator("#toc .toc-topics > li")
    assert toc.count() == 3
    if shots: page.screenshot(path=f"{shots}/graw-start.png", full_page=True)
    topics = page.evaluate("ORDER.filter(t=>sectionOf(t)==='Grawitacja')")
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
                checked += 1
            if shots:
                page.evaluate(f"state.tabs['{t}-{side}']=0;update()")
                page.screenshot(path=f"{shots}/graw-{t}-{side}.png", full_page=True)
    assert checked == 30, checked
    assert page.locator("#progress").inner_text() == "30 / 30 oddanych"
    # common errors and figures
    page.evaluate("goTo(12,'cke2',{scroll:false});state.tabs['12-cke2']=2;update()")
    panel = page.locator('.panel[data-side="cke2"]')
    panel.locator('[data-value="0"]').fill("0,67")
    panel.locator('[data-action="check"]').click()
    assert "promienia orbity" in panel.locator("[data-message]").inner_text(), panel.locator("[data-message]").inner_text()
    page.evaluate("goTo(13,'cke',{scroll:false});state.tabs['13-cke']=2;update()")
    panel = page.locator('.panel[data-side="cke"]')
    panel.locator('[data-value="0"]').fill("82,2")
    panel.locator('[data-action="check"]').click()
    assert "półoś" in panel.locator("[data-message]").inner_text()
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
    assert imgs >= 15, imgs
    page.evaluate("goTo(14,'cke3',{scroll:false})")
    assert "Termodynamika · Temat 1" in page.locator("#next-step").inner_text(), page.locator("#next-step").inner_text()
    page.reload(); page.locator("#part-tabs button").first.wait_for()
    assert page.locator("#progress").inner_text() == "30 / 30 oddanych"
    mobile = browser.new_page(viewport={"width": 390, "height": 839})
    mobile.goto(target + "#grawitacja"); mobile.locator("#part-tabs button").first.wait_for()
    if shots: mobile.screenshot(path=f"{shots}/graw-mobile.png", full_page=True)
    assert not errors, errors
    print(f"OK grawitacja: {checked} podzadań sprawdzonych kluczem, {imgs} rysunków")
    browser.close()
