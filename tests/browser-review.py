"""Optional local Chromium review; start npm start first. No external submission."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
BASE="http://127.0.0.1:4173"
artifacts=Path(os.environ.get("PORTFOLIO_REVIEW_DIR","../review-render"))
artifacts.mkdir(parents=True,exist_ok=True)
failures=[]
rows=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH","/usr/bin/chromium"),args=["--no-sandbox","--disable-dev-shm-usage"])
    for locale in ("ja","en","uz"):
        for theme in ("light","dark"):
            for width in (320,375,768,1024,1440):
                page=browser.new_page(viewport={"width":width,"height":950},color_scheme=theme, reduced_motion="reduce")
                errors=[]
                page.on("pageerror",lambda e:errors.append(str(e)))
                page.on("console",lambda m:errors.append(m.text) if m.type=="error" else None)
                try:
                    page.goto(f"{BASE}/{locale}/",wait_until="networkidle")
                    assert page.locator("html").get_attribute("lang")==locale
                    assert page.locator("[data-project]").count()==6
                    assert page.locator(".timeline-row").count()==3
                    assert page.locator('.timeline-row[data-current="true"] .timeline-status').count()==1
                    assert page.locator('.timeline-row[data-current="false"] .timeline-marker').count()==2
                    assert page.locator('.timeline-row[data-current="true"] .timeline-marker').evaluate("(e)=>getComputedStyle(e,'::after').animationName")=="none"
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),"horizontal overflow"
                    assert page.locator("html").evaluate("(e)=>e.classList.contains('dark')")== (theme=="dark")
                    page.keyboard.press("Tab")
                    assert page.evaluate("document.activeElement.classList.contains('skip-link')")
                    page.evaluate("document.activeElement.blur()")
                    if width in (375,1440):
                        page.screenshot(path=str(artifacts/f"{locale}-{theme}-{width}.png"),full_page=True)
                    if width==1440:
                        page.locator("[data-project]").first.locator("h3 a").click()
                        page.wait_for_load_state("networkidle")
                        assert page.locator("h1").inner_text()=="Enterprise Engineering Framework"
                        page.locator(".language a").filter(has_text="EN" if locale!="en" else "JA").click()
                        page.wait_for_load_state("networkidle")
                        assert page.url.endswith("/projects/enterprise-engineering-framework/")
                    assert not errors, errors
                    rows.append({"locale":locale,"theme":theme,"width":width,"status":"pass"})
                    print(locale,theme,width,"pass",flush=True)
                except Exception as exc:
                    print(locale,theme,width,"fail",str(exc),flush=True)
                    failures.append(str(exc));rows.append({"locale":locale,"theme":theme,"width":width,"status":"fail","error":str(exc)})
                finally: page.close()
    # Finite CSS pulse starts only when the current role comes into view.
    for locale in ("ja","en","uz"):
        for theme in ("light","dark"):
            page=browser.new_page(viewport={"width":375,"height":850},color_scheme=theme,reduced_motion="no-preference")
            page.goto(f"{BASE}/{locale}/",wait_until="domcontentloaded")
            current=page.locator('.timeline-row[data-current="true"]')
            current.scroll_into_view_if_needed()
            page.locator(".timeline-pulse").wait_for()
            assert current.locator(".timeline-marker").evaluate("(e)=>getComputedStyle(e,'::after').animationName")=="timeline-pulse"
            assert current.locator(".timeline-marker").evaluate("(e)=>getComputedStyle(e,'::after').animationIterationCount")=="2"
            assert page.locator('.timeline-row[data-current="false"] .timeline-marker').first.evaluate("(e)=>getComputedStyle(e,'::after').animationName")=="none"
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            page.locator("#experience").screenshot(path=str(artifacts/f"timeline-{locale}-{theme}-375.png"))
            print("timeline pulse",locale,theme,"pass",flush=True)
            page.close()
    # Test form without any real submission, intercepting both response paths.
    page=browser.new_page(color_scheme="light")
    page.goto(BASE+"/en/",wait_until="networkidle")
    page.locator(".form-panel summary").click()
    page.locator("#contact-name").fill("Local test")
    page.locator("#contact-email").fill("test@example.invalid")
    page.locator("#contact-message").fill("Local test; never sent.")
    page.route(BASE+"/",lambda r:r.fulfill(status=500,body="Local mock") if r.request.method=="POST" else r.continue_())
    page.locator("form button").click()
    page.get_by_role("status").filter(has_text="Could not send").wait_for()
    page.unroute(BASE+"/")
    page.route(BASE+"/",lambda r:r.fulfill(status=200,body="Local mock") if r.request.method=="POST" else r.continue_())
    page.locator("form button").click()
    page.get_by_role("status").filter(has_text="Message sent").wait_for()
    # Theme switch and no-JS localized content.
    page.locator(".theme-button").click()
    assert page.locator("html").evaluate("(e)=>e.classList.contains('dark')")
    page.reload(wait_until="networkidle")
    assert page.locator("html").evaluate("(e)=>e.classList.contains('dark')")
    page.close()
    nojs=browser.new_context(java_script_enabled=False)
    for locale in ("ja","en","uz"):
        page=nojs.new_page()
        page.goto(f"{BASE}/{locale}/",wait_until="domcontentloaded")
        assert page.locator("html").get_attribute("lang")==locale
        assert page.locator("[data-project]").count()==6
        assert page.locator(".timeline-row").count()==3
        assert page.locator('.timeline-row[data-current="true"] .timeline-status').count()==1
        page.close()
    nojs.close()
    axe=Path(os.environ.get("AXE_SCRIPT","../review-tools/node_modules/axe-core/axe.min.js"))
    axe_results=[]
    if axe.is_file():
        for locale in ("ja","en","uz"):
            for theme in ("light","dark"):
                page=browser.new_page(viewport={"width":1440,"height":950},color_scheme=theme)
                page.goto(f"{BASE}/{locale}/",wait_until="networkidle")
                page.add_script_tag(path=str(axe.resolve()))
                result=page.evaluate("async()=>await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})")
                violations=[{"id":v["id"],"impact":v["impact"],"nodes":len(v["nodes"])} for v in result["violations"]]
                axe_results.append({"locale":locale,"theme":theme,"violations":violations})
                print("axe",locale,theme,violations,flush=True)
                page.close()
        (artifacts/"axe-results.json").write_text(json.dumps(axe_results,indent=2))
        if any(r["violations"] for r in axe_results): failures.append("axe violations found")
    else: print("axe-core not available; skipped")
    browser.close()
(artifacts/"browser-results.json").write_text(json.dumps(rows,indent=2,ensure_ascii=False))
print(f"Browser matrix: {len(rows)-len(failures)}/{len(rows)} passed; mocked form paths passed")
if failures: raise SystemExit("\n".join(failures))
