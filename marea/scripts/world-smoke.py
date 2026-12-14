"""Touch routes through the built game. Optional untouched screenshots go outside the source tree."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

base = os.environ.get('GAME_URL','http://127.0.0.1:8080/mobile/')
out = os.environ.get('SHOTS')
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME'), args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    t = browser.new_page(viewport={'width':844, 'height':390}, has_touch=True, is_mobile=True)
    t.set_default_timeout(45000)
    t.on('pageerror',lambda e: errors.append(str(e)))
    def capture(name):
        if out:
            Path(out).mkdir(parents=True, exist_ok=True)
            t.wait_for_timeout(600)
            t.screenshot(path=str(Path(out)/(name+'.png')))
    def tap(attribute, key):
        t.locator(f'[data-{attribute}="{key}"]:visible').first.tap()
    def room(key):
        tap('cove',key)
    def car(key):
        tap('road',key)
    t.goto(base+'#lobi')
    t.wait_for_selector('#cvWorld')
    room('levels')
    t.locator('[data-cove^="level:"]').filter(has_text='712').first.tap()
    t.wait_for_selector('#cvGuide [data-cove="levels"]')
    capture('hall')
    room('room:1')
    t.wait_for_selector('#cvGuide [data-cove="room:-1"]')
    assert '712' in t.locator('.cvStrip .on').inner_text()
    capture('room')
    tap('cove', 'room:-1')
    t.wait_for_selector('#cvGuide [data-cove="levels"]')
    print('Lobby → elevator → 712 → elevator', flush=True)
    t.goto(base+'?drive#gt')
    car('roam')
    car('cam')
    t.wait_for_function("parseInt(document.querySelector('#kph')?.innerText)>10")
    assert t.locator('[data-road="gear"]').is_disabled()
    capture('drive')
    brake=t.locator('[data-road="brake"]').bounding_box()
    t.mouse.move(brake['x']+brake['width']/2, brake['y']+brake['height']/2)
    t.mouse.down()
    t.wait_for_function("parseInt(document.querySelector('#kph')?.innerText)===0")
    car('gear')
    t.mouse.up()
    t.wait_for_function("document.querySelector('[data-road=gear]').innerText==='R'")
    car('cam')
    print('Car moves, gear locks, brake and reverse work',flush=True)
    assert not errors,errors
    browser.close()
