from os import environ
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
target = (root / "fizLOGOS-termodynamika.html").as_uri()
edge = Path("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe")
browser_path = environ.get("FIZLOGOS_BROWSER") or (str(edge) if edge.exists() else None)
def go(pg, topic, part="tasks"):
    pg.locator(f'button[data-topic="{topic}"]').click()
    pg.locator(f'#part-tabs button[data-part="{part}"]').click()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=browser_path, headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1024})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(target)
    page.locator("#part-tabs button").first.wait_for()
    assert page.title() == "fizLOGOS · Termodynamika"
    tabs = page.locator("#part-tabs")
    assert tabs.locator('[data-part="theory"]').get_attribute("aria-pressed") == "true"
    assert "6 sekcji" in tabs.inner_text() and "0/6 sprawdzonych" in tabs.inner_text()
    assert page.locator("#panels").is_hidden() and page.locator("#layout").is_hidden()
    intro = page.locator(".intro-box")
    assert intro.locator(".intro-question details").first.get_attribute("open") is None
    intro.locator(".intro-question summary").first.click()
    assert "energię kinetyczną" in intro.locator(".intro-question details").first.inner_text()
    assert intro.locator(".intro-figure svg").count() == 3
    page.mouse.wheel(0, 3000)
    assert tabs.is_visible() and tabs.bounding_box()["y"] < 20
    intro.locator(".intro-next [data-part=tasks]").click()
    assert page.locator("#topic-intro").is_hidden()
    assert page.locator(".panel").count() == 2 and page.locator(".panel").first.is_visible()
    assert tabs.locator('[data-part="tasks"]').get_attribute("aria-pressed") == "true"
    gap = page.evaluate("document.getElementById('panels').getBoundingClientRect().top - document.getElementById('part-tabs').getBoundingClientRect().bottom")
    assert 0 <= gap < 40, gap
    page.reload()
    assert page.locator(".panel").first.is_visible()
    for image in page.locator(".diagram img").all():
        assert image.evaluate("(img) => img.complete && img.naturalWidth > 100")

    cke = page.locator(".panel.cke")
    own = page.locator(".panel.own")
    cke.locator("[data-action=check]").click()
    assert "Uzupełnij" in cke.locator("[data-message]").inner_text()
    assert page.locator("#progress").inner_text() == "0 / 18 oddanych"
    for i, token in enumerate(("P", "F", "P")):
        cke.locator(f'input[data-value="{i}"][value="{token}"]').check()
    cke.locator("[data-action=check]").click()
    assert "2/2 pkt" in cke.locator("[data-message]").inner_text()
    assert page.locator("#progress").inner_text() == "1 / 18 oddanych"
    cke.locator("[data-action=hint]").click()
    assert "V ∝ T/p" in cke.locator(".hint").inner_text()
    own.locator('[data-task="1"]').click()
    own.locator("[data-value]").fill("4/9")
    own.locator("[data-note]").fill("W stanie A i D T jest identyczne, więc V ∝ 1/p.")
    own.locator("[data-action=check]").click()
    assert "1/1 poprawnych" in own.locator("[data-message]").inner_text()
    own.locator("[data-value]").fill("2,25")
    own.locator("[data-action=check]").click()
    assert "odwrotny stosunek" in own.locator("[data-message]").inner_text()
    own.locator("[data-value]").fill("x")
    own.locator("[data-action=check]").click()
    assert "Wpisz liczbę" in own.locator("[data-message]").inner_text()
    own.locator("[data-value]").fill("4/9")
    own.locator("[data-action=check]").click()
    page.reload()
    assert own.locator("[data-value]").input_value() == "4/9"
    assert "identyczne" in own.locator("[data-note]").input_value()
    assert page.locator("#progress").inner_text() == "2 / 18 oddanych"

    cke.locator('[data-task="1"]').click()
    box = cke.locator(".sketch canvas").bounding_box()
    page.mouse.move(box["x"] + 30, box["y"] + 30)
    page.mouse.down()
    page.mouse.move(box["x"] + 100, box["y"] + 65, steps=3)
    page.mouse.up()
    assert page.evaluate("JSON.parse(localStorage.getItem('fizlogos.termolab.v1')).answers['0-cke-1'].strokes[0].length") > 1
    cke.locator("[data-action=clear-sketch]").click()
    assert page.evaluate("JSON.parse(localStorage.getItem('fizlogos.termolab.v1')).answers['0-cke-1'].strokes.length") == 0
    page.locator("#mode").click()
    assert page.locator(".solution, [data-action=hint], .meta-links a:nth-child(2)").count() == 0
    own.locator("[data-action=check]").click()
    assert "Odpowiedź zapisana" in own.locator("[data-message]").inner_text()
    page.locator("#mode").click()
    page.locator('button[data-view="own"]').click()
    assert page.locator(".panel").count() == 1
    page.locator('button[data-view="both"]').click()
    go(page, 1)
    assert page.locator("#science-lesson").is_hidden()
    assert page.locator("#bridge").is_hidden()
    cke.locator('[data-task="2"]').click()
    assert cke.locator(".diagram").count() == 2
    cke.locator(".diagram.task-extra").click()
    assert page.locator("dialog").is_visible()
    page.keyboard.press("Escape")
    assert not page.locator("dialog").is_visible()
    cke.locator('input[value="D"]').check()
    cke.locator("[data-action=check]").click()
    assert "1/1 pkt" in cke.locator("[data-message]").inner_text()
    assert page.locator(".phase-chart").is_visible()
    assert page.locator("#bridge").is_hidden()

    for i in range(3):
        go(page, i)
        for side in (cke, own):
            for j in range(3):
                side.locator(f'[data-task="{j}"]').click()
                assert side.locator(".prompt").inner_text()
    def answer(panel, task, values):
        panel.locator(f'[data-task="{task}"]').click()
        for i, value in enumerate(values):
            panel.locator(f'input[data-value="{i}"]').fill(value)
        panel.locator("[data-action=check]").click()
        return panel.locator("[data-message]").inner_text()

    cases = [
        (0, cke, 2, ["5"], "1/1 poprawnych"),
        (0, cke, 2, ["-5"], "Wartość bezwzględna jest poprawna"),
        (0, cke, 2, ["3"], "użyj Cₚ = Cᵥ + R"),
        (1, cke, 0, ["336000"], "Wartość jest poprawna w J/kg"),
        (1, cke, 0, ["3,36·10^5"], "podziel wynik przez 1000"),
        (1, cke, 0, ["378"], "Sprawdź jeden krok"),
        (1, cke, 1, ["2,05"], "1/1 poprawnych"),
        (1, cke, 1, ["1,9"], "1/1 poprawnych"),
        (1, cke, 1, ["0,5"], "Sprawdź jeden krok"),
        (1, own, 1, ["100000"], "Wartość jest poprawna w J/kg"),
        (1, own, 1, ["120"], "Sprawdź jeden krok"),
        (1, own, 2, ["1,3"], "1/1 poprawnych"),
        (1, own, 2, ["0,75"], "Sprawdź jeden krok"),
        (2, cke, 2, ["2,1"], "Wartość jest poprawna w kJ"),
        (2, cke, 2, ["2625"], "Sprawdź jeden krok"),
        (2, cke, 2, ["1050"], "Sprawdź jeden krok"),
        (2, own, 0, ["6,25"], "Sprawdź jeden krok"),
        (2, own, 0, ["2,5"], "Sprawdź jeden krok"),
        (2, own, 2, ["1650", "600"], "Sprawdź jeden krok"),
        (2, own, 2, ["1650", "1200"], "Sprawdź jeden krok"),
        (2, own, 2, ["1,65", "1,8"], "Wartość jest poprawna w kJ"),
        (2, own, 2, ["1650", "1800"], "2/2 poprawnych"),
    ]
    for topic, side, task, values, expected in cases:
        go(page, topic)
        text = answer(side, task, values)
        assert expected in text, (topic, task, values, text)

    go(page, 1)
    assert page.locator("#bridge").is_hidden()
    answer(own, 0, ["1"] * own.locator("input[data-value]").count())
    assert page.locator("#bridge").is_visible()
    page.reload()
    assert page.locator("#bridge").is_visible()
    page.locator("#start-melting").click()
    assert page.locator("#topic-intro").is_visible() and page.locator("#science-lesson").is_hidden()
    page.locator('#part-tabs [data-part="tasks"]').click()
    assert page.locator("#phase-title").inner_text() == "Topnienie substancji"
    page.locator('[data-phase="2"]').click()
    assert "Ogrzewanie cieczy" in page.locator("#phase-title").inner_text()
    assert "Zaznaczony odcinek CD" in page.locator(".phase-chart figcaption").inner_text()
    page.locator('[data-phase="1"]').click()
    own.locator('[data-task="1"]').click()
    assert "jeden kilogram" in own.locator(".plain-brief").inner_text()
    own.locator('[data-action="theory"]').click()
    assert "dżul na sekundę" in own.locator(".why p").inner_text()
    assert own.locator(".hint-ladder li").count() == 0
    for level in range(1, 4):
        own.locator('[data-action="hint"]').click()
        assert own.locator(".hint-ladder li").count() == level
    assert own.locator('[data-action="hint"]').is_disabled()
    text = answer(own, 1, ["120"])
    assert "0/1 poprawnych" in text
    assert "moc całej grzałki" not in text
    own.locator('[data-probe="0"]').fill("200")
    own.locator('[data-probe-check="0"]').click()
    assert "Dobrze odczytujesz" in own.locator('.probe-step').nth(0).locator('[role=status]').inner_text()
    own.locator('[data-probe="1"]').fill("48")
    own.locator('[data-probe-check="1"]').click()
    assert "Wpisałeś pełną moc grzałki" in own.locator('.probe-step').nth(1).locator('[role=status]').inner_text()
    own.locator('[data-probe="1"]').fill("40")
    own.locator('[data-probe-check="1"]').click()
    assert "Poprawnie uwzględniasz straty" in own.locator('.probe-step').nth(1).locator('[role=status]').inner_text()
    own.locator('[data-probe="2"]').fill("8000")
    own.locator('[data-probe-check="2"]').click()
    own.locator('[data-action="retry"]').click()
    assert own.locator("[data-value]").evaluate("(el) => el === document.activeElement")
    assert "1/1 poprawnych" in answer(own, 1, ["100"])
    assert own.locator('.probe-result[data-ok="true"]').count() == 3
    own.locator('[data-reason="1"]').check()
    assert "Moc grzałki przez cały czas wynosi 48 W" in own.locator("[data-reason-feedback]").inner_text()
    own.locator('[data-reason="0"]').check()
    assert "40 J w każdej sekundzie" in own.locator("[data-reason-feedback]").inner_text()
    page.reload()
    assert own.locator('.probe-step .probe-result[data-ok="true"]').count() == 3
    assert own.locator('[data-reason="0"]').is_checked()
    own.locator("[data-related]").click()
    assert cke.locator("[aria-current=step]").inner_text().startswith("21.1")
    page.locator("#mode").click()
    assert page.locator(".plain-brief, .phase-chart, .probe-card, .solution, [data-action=hint]").count() == 0
    page.locator("#mode").click()
    assert own.locator('.probe-step .probe-result[data-ok="true"]').count() == 3

    page.locator('[data-start-lesson="2"]').click()
    assert "3.5 Energia wewnętrzna jako funkcja stanu" in page.locator(".intro-box").inner_text()
    page.locator('#part-tabs [data-part="tasks"]').click()
    assert "Współrzędne stanu gazu" in page.locator("#phase-title").inner_text()
    assert page.locator(".phase-chart svg").is_visible()
    page.locator('[data-phase="1"]').click()
    assert "Siła nacisku na tłok" in page.locator(".phase-chart figcaption").inner_text()
    page.locator('[data-phase="2"]').click()
    assert "ΔU = Q + W" in page.locator(".phase-equation").inner_text()
    lesson_text = page.locator("#science-lesson").inner_text()
    assert "ACB" not in lesson_text and "trapez" not in lesson_text
    cke.locator('[data-task="2"]').click()
    assert "pracę" in cke.locator(".plain-brief").inner_text()
    cke.locator('[data-action="hint"]').click()
    assert cke.locator(".hint-ladder li").count() == 1
    cke.locator('[data-action="hint"]').click()
    assert "trapezu" in cke.locator(".hint-ladder li").last.inner_text()

    assert "1/2 poprawnych" in answer(own, 1, ["400", "600"])
    assert "1/2 poprawnych" in answer(own, 2, ["1610", "1800"])
    assert not own.locator(".carried").is_visible()
    assert "1/2 poprawnych" in answer(own, 2, ["1600", "1800"])
    assert "1200 J + 400 J" in own.locator(".carried").inner_text()
    assert "Na drodze AB" in own.locator(".carried").inner_text()
    assert "Na drodze ACB" not in own.locator(".carried").inner_text()
    own.locator('[data-action="previous-work"]').click()
    assert own.locator("[aria-current=step]").inner_text().startswith("3.2")
    assert "2/2 poprawnych" in answer(own, 1, ["450", "600"])
    own.locator('[data-task="2"]').click()
    assert own.locator('input[data-value="0"]').input_value() == "1600"
    assert not own.locator(".carried").is_visible()
    assert "2/2 poprawnych" in answer(own, 2, ["1650", "1800"])
    own.locator('[data-reason="0"]').check()
    assert "150 J" in own.locator("[data-reason-feedback]").inner_text()
    own.locator("[data-related]").click()
    assert cke.locator("[aria-current=step]").inner_text().startswith("6.3")
    page.locator("#mode").click()
    assert page.locator(".phase-chart, .intro-box, .plain-brief, .carried, .reason-card").count() == 0
    assert page.locator("#part-tabs").is_hidden()
    assert not errors, errors
    mobile = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    mobile.goto(target)
    mobile.locator('#part-tabs [data-part="tasks"]').click()
    assert mobile.evaluate("document.documentElement.scrollWidth") == 390
    boxes = mobile.locator(".panel").all()
    assert boxes[1].bounding_box()["y"] > boxes[0].bounding_box()["y"]
    go(mobile, 1)
    assert mobile.locator("#science-lesson").is_hidden()
    mobile_cke = mobile.locator(".panel.cke")
    mobile_cke.locator('[data-task="2"]').click()
    mobile_cke.locator('input[value="D"]').check()
    mobile_cke.locator("[data-action=check]").click()
    assert mobile.evaluate("document.documentElement.scrollWidth") == 390
    assert mobile.locator(".phase-chart").is_visible()
    go(mobile, 2)
    mobile.locator('button[data-phase="2"]').click()
    assert mobile.evaluate("document.documentElement.scrollWidth") == 390
    assert mobile.locator(".phase-chart svg").is_visible()
    for topic in range(3):
        go(mobile, topic, "theory")
        mobile.locator(".intro-why summary").first.click()
        assert mobile.evaluate("document.documentElement.scrollWidth") == 390, topic
    browser.close()
print("OK: 18 podzadań, menu teoria/zadania, wstępy do 3 tematów, 2 lekcje, stopnie pomocy, błędna odpowiedź i błąd przeniesiony, przejście do CKE, zapis odpowiedzi, tryby i telefon")
