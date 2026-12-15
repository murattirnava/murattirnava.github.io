"""Check the hotel room book, concierge posting and an office handover with touch input."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    t=b.new_page(viewport={'width':844,'height':390},is_mobile=True,has_touch=True)
    t.set_default_timeout(50000)
    errors=[]
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.on('console',lambda x: print(x.text[:160],flush=True) if x.type=='error' else None)
    def shot(name):
        if os.getenv('SHOTS'):
            t.wait_for_timeout(670)
            t.screenshot(path=str(Path(os.environ['SHOTS'])/(name+'.png')))
    def tap(key):
        t.locator('[data-cove="'+key+'"]:visible').first.tap()
    def cash():
        return t.evaluate('JSON.parse(localStorage["marea.mobile3.1"]).cash')
    t.goto(os.getenv('GAME_URL','http://127.0.0.1:8080/mobile/'))
    t.locator('[data-act=mainHotel]').first.tap()
    t.wait_for_selector('[data-cove="desk:night"]')
    shot('lobi')
    tap('levels')
    assert t.locator('.hmFloor').count()==14
    shot('directory')
    tap('locate')
    t.wait_for_selector('[data-cove=concierge]')
    assert '503' in t.locator('.cvStrip .on').inner_text()
    shot('503')
    tap('concierge')
    shot('request')
    tap('selectExtra:1')
    assert cash()==1250000
    tap('sellExtra:1:1')
    assert cash()==1251950
    tap('levels')
    assert t.locator('.hmNote').count()==0
    print('Room 503 · net 1950',flush=True)
    tap('level:10')
    tap('room:0')
    t.wait_for_selector('.hmTag')
    shot('suite')
    tap('levels')
    tap('level:1')
    t.wait_for_selector('[data-cove="desk:planner"]')
    shot('meeting')
    tap("levels")
    tap("level:14")
    t.wait_for_selector("[data-cove=dinner]")
    shot("dining")
    tap("room:0")
    t.wait_for_selector('[data-cove="desk:food"]')
    shot("kitchen")
    tap("room:2")
    t.wait_for_selector('[data-cove="desk:pool"]')
    shot("spa")
    tap("levels")
    tap("level:1")
    tap('room:2')
    tap('desk:team')
    t.wait_for_selector('#panel')
    assert 'Personel' in t.locator('#panel').inner_text()
    t.reload()
    t.locator('[data-act=mainHotel]').first.tap()
    tap('levels')
    assert t.locator('.hmNote').count()==0 and cash()==1251950
    assert not errors,errors
    print('Meeting room, HR, reload and duplicate guard passed')
    b.close()
