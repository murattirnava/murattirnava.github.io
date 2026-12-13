"""Disposable browser context. All cash and time changes are confined to localhost."""
from playwright.sync_api import sync_playwright
import os

pw=sync_playwright().start()
b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader'])
def page():
    return b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
url='http://127.0.0.1:8080/mobile/'
errors=[]
t=page()
t.set_default_timeout(15000)
t.on('pageerror',lambda e:errors.append(str(e)))
def tap(a):
 t.locator('[data-act="'+a+'"]:visible').last.tap()
def state():
 return t.evaluate("JSON.parse(localStorage.getItem('marea.mobile3.1'))")
t.goto(url)
t.wait_for_timeout(1250)
for w,h in [(667,375),(740,360),(844,390),(915,412),(390,844),(360,800)]:
 t.set_viewport_size(dict(width=w,height=h))
 for pn in ['phone','partner','lab','away','apps']:
  tap('open:'+pn)
  if pn=='lab':t.wait_for_selector('#pkScrub')
  sizes=t.evaluate("""()=>{let a=document.querySelector('.pkMain');return [a.scrollWidth-a.clientWidth,a.scrollHeight-a.clientHeight]}""")
  assert sizes[0]<=2,(w,pn,sizes)
 print('layout',w,h,flush=True)
t.set_viewport_size(dict(width=844,height=390))
tap('open:lab')
tap('option:change:10')
tap('commitRate')
assert list(state()['season']['plan'].values())==[10]*14
tap('open:partner');tap('option:deposit:80')
assert t.locator('[data-act=acceptMandate]').is_disabled()
tap('option:exclusive:1');tap('acceptMandate')
assert len(state()['contracts'])==1
print('signed cash',state()['cash'],flush=True)
tap('open:away');tap('option:limit:3');tap('armAway')
assert state()['away']['days']==3
t.evaluate("()=>{ const stamp=Date.now;Date.now=()=>stamp()+10800000 }")
tap('resumeAway')
print(state()['returnLog'],flush=True)
assert state()['day']==4 and 'away' not in state()
t.reload()
t.wait_for_selector('.pkSet')
assert state()['day']==4
t.locator('.pkSet').tap()
for i in range(4):
 tap('quality')
 assert t.evaluate("localStorage.getItem('mareamobile.quality')")==str(i)
tap('slot:2')
t.wait_for_selector('.pkSet');t.wait_for_timeout(250)
assert '1.250.000' in t.locator('.pkHome').inner_text()
print('slots OK',flush=True)
t.locator('.pkSet').tap();tap('slot:1')
t.wait_for_timeout(500)
t.wait_for_selector('.pkHome')
assert state()['day']==4
t.evaluate('navigator.serviceWorker.ready.then(()=>true)')
t.context.set_offline(True);t.reload();t.wait_for_selector('.pkHome')
tap('open:lab');t.wait_for_selector('#pkScrub')
print('offline worker',t.evaluate('navigator.serviceWorker.controller.scriptURL'),flush=True)
assert not errors,errors
b.close()
pw.stop()
