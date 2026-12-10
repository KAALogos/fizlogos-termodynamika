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
    page.goto(target)
    page.locator("#part-tabs button").first.wait_for()
    assert page.title() == "fizLOGOS · Mechanika", page.title()
    assert page.locator("#section-title").inner_text() == "Mechanika"
    assert page.locator("#sections button").count() == 6
    assert page.locator("#progress").inner_text() == "0 / 54 oddanych", page.locator("#progress").inner_text()
    toc = page.locator("#toc .toc-topics > li")
    assert toc.count() == 5
    if shots: page.screenshot(path=f"{shots}/mech-start.png", full_page=True)
    topics = page.evaluate("ORDER.filter(t=>sectionOf(t)==='Mechanika')")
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
                page.screenshot(path=f"{shots}/mech-{t}-{side}.png", full_page=True)
    assert checked == 54, checked
    assert page.locator("#progress").inner_text() == "54 / 54 oddanych"
    # common error diagnosis
    page.evaluate("goTo(5,'cke',{scroll:false});state.tabs['5-cke']=2;update()")
    panel = page.locator('.panel[data-side="cke"]')
    panel.locator('[data-value="0"]').fill("15")
    panel.locator('[data-action="check"]').click()
    assert "siły wypadkowej FW2" in panel.locator("[data-message]").inner_text()
    page.evaluate("goTo(4,'own',{scroll:false});state.tabs['4-own']=0;update()")
    panel = page.locator('.panel[data-side="own"]')
    panel.locator('[data-value="1"]').fill("4")
    panel.locator('[data-action="check"]').click()
    assert "Ujemny fragment prędkości" in panel.locator("[data-message]").inner_text()
    assert panel.locator("img").first.evaluate("i=>i.complete&&i.naturalWidth>0")
    # theory: sections and figures
    figs = 0
    for t in topics:
        page.evaluate(f"goTo({t},'theory',{{scroll:false}})")
        box = page.locator("#topic-intro")
        assert box.locator("h4").count() >= 4
        figs += box.locator(".intro-figure svg").count()
        assert "_" not in box.inner_text()
        if shots: page.screenshot(path=f"{shots}/mech-{t}-theory.png", full_page=True)
    assert figs == 17, figs
    # navigation across sections
    page.evaluate("goTo(8,'own',{scroll:false})")
    assert "Bryła sztywna · Temat 1" in page.locator("#next-step").inner_text(), page.locator("#next-step").inner_text()
    page.locator("#sections [data-section-go='Termodynamika']").click()
    assert page.title() == "fizLOGOS · Termodynamika" and page.url.endswith("#termodynamika")
    assert page.locator("#progress").inner_text() == "0 / 40 oddanych"
    page.locator("#sections [data-section-go='Mechanika']").click()
    assert page.evaluate("state.topic") == 8
    page.reload(); page.locator("#part-tabs button").first.wait_for()
    assert page.evaluate("state.topic") == 8 and page.locator("#progress").inner_text() == "54 / 54 oddanych"
    mobile = browser.new_page(viewport={"width": 390, "height": 839})
    mobile.goto(target); mobile.locator("#part-tabs button").first.wait_for()
    if shots: mobile.screenshot(path=f"{shots}/mech-mobile.png", full_page=True)
    mobile.locator("#toc-toggle").click()
    if shots: mobile.screenshot(path=f"{shots}/mech-mobile-toc.png")
    assert not errors, errors
    print(f"OK mechanika: {checked} podzadań sprawdzonych kluczem, nawigacja między działami")
    browser.close()
