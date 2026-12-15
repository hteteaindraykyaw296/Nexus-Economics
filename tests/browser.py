"""Run with Python Playwright and Chromium against Vite on port 3000."""
from pathlib import Path
import os
import re
from playwright.sync_api import sync_playwright

URL = os.getenv("NEXUS_URL", "http://localhost:3000/") + "#"
routes = re.findall(r'\[\s*"(/[^"]*)",', Path("src/App.tsx").read_text().split("function Brand")[0])
routes += ["/lab?mode=advanced"] + [f"/lab?step={i}" for i in range(2, 6)]

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path="/usr/bin/chromium")
    errors = []
    page = browser.new_page()
    page.set_default_timeout(5000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(URL + "/math")
    language = page.locator(".language select")
    currency = page.locator("header .currency")
    language.select_option("my")
    currency.select_option("THB")
    page.goto(URL + "/community")
    page.reload()
    assert language.input_value() == "my" and currency.input_value() == "THB"
    language.select_option("en")
    assert currency.input_value() == "THB"
    page.goto(URL + "/math")
    page.locator('button[aria-pressed]').first.click()
    assert currency.input_value() == "MMK"
    converter, impact = page.locator("article.math").all()
    converter.locator("input").nth(1).fill("3700")
    converter.locator("input").last.fill("34")
    assert "370,000" in converter.inner_text() and "3,400" in converter.inner_text()
    assert "3,697.10" in page.locator(".marketbar").inner_text()
    converter.get_by_text("Apply These Rates").click()
    assert "3,700.00" in page.locator(".marketbar").inner_text()
    for kind in ["capital", "chemicalPrice", "maintenance"]:
        impact.locator("select").first.select_option(kind)
        cost = impact.locator("input").first
        original = float(cost.input_value())
        impact.get_by_text("Apply Exchange Rate Scenario").click()
        page.wait_for_url("**/lab?mode=advanced")
        page.locator(".controls").wait_for()
        page.goto(URL + "/math")
        impact.locator("select").first.select_option(kind)
        assert abs(float(cost.input_value()) - original * 1.05) < 0.001
        page.get_by_text("Restore pre-shock").click()
        page.goto(URL + "/lab")
        page.locator(".basic").wait_for()
        page.goto(URL + "/math")
        impact.locator("select").first.select_option(kind)
        assert float(cost.input_value()) == original
    for lang in ("my", "en"):
        language.select_option(lang)
        page.goto(URL + "/demo")
        for i in range(4):
            page.get_by_role("button",name="Next" if lang=="en" else "နောက်တစ်ဆင့်",exact=True).click()
        page.locator("article.math input").first.wait_for()
        page.get_by_role("button",name="Use for the final demonstration step" if lang=="en" else "နောက်ဆုံးအဆင့်တွင် သုံးရန်").click()
        page.get_by_role("button",name="Next" if lang=="en" else "နောက်တစ်ဆင့်",exact=True).click()
        page.locator("main a.btn").first.wait_for()
        page.goto(URL + "/math")
        for w in (320, 1100, 1190, 1280, 1351, 1400):
            page.set_viewport_size({"width": w, "height": 820})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), (lang,w)
        page.locator("article.math input").first.fill("-1")
        alert=page.locator("article.math [role=alert]")
        assert bool(re.search("[က-အ]",alert.inner_text())) == (lang=="my")
        page.locator("article.math input").first.fill("100")
        for code in ("USD","THB","MMK"):
            page.locator("button[aria-pressed]").filter(has_text=code).click()
            assert currency.input_value()==code
        page.goto(URL + "/lab?mode=advanced")
        page.locator(".recharts-legend-item").first.wait_for()
        legends = page.locator(".recharts-legend-item").all_inner_texts()
        assert all(bool(re.search("[က-အ]",v)) == (lang=="my") for v in legends), legends
    for lang in ("my", "en"):
        language.select_option(lang)
        for width in (390, 1440):
            page.set_viewport_size({"width": width, "height": 900})
            for route in routes:
                page.goto(URL + route)
                page.wait_for_function("() => document.querySelector('main')?.innerText.length > 40")
                page.evaluate("document.fonts.ready")
                page.wait_for_timeout(350)
                assert page.locator("html").get_attribute("lang") == lang
                assert len(page.locator("main").inner_text()) > 40, route
                if page.evaluate("document.documentElement.scrollWidth > innerWidth+1"):
                    errors.append(f"overflow {route} {width} {lang}")
                if os.getenv("SCREENSHOT_DIR"):
                    page.screenshot(path=Path(os.environ["SCREENSHOT_DIR"]) / f"{width}-{lang}-{routes.index(route)}.png")

    assert not errors, errors
    print("Passed", len(routes)*4, "route checks")
