"""Tap a three-night rehearsal, then reload a real career with a test deed."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 t=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
 t.set_default_timeout(45000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 def tap(a,attr='cove'):
  t.locator('[data-'+attr+'="'+a+'"]:visible').last.tap()
 def shot(name):
  if os.getenv('SHOTS'):
   t.wait_for_timeout(450)
   t.screenshot(path=str(Path(os.environ['SHOTS'])/(name+'.png')))
 def state():
  return t.evaluate('JSON.parse(localStorage.getItem("marea.mobile3.1"))')
 def detail():
  return t.locator('.keyGrid section').last.inner_text()
 url='http://127.0.0.1:8080/mobile/'
 t.goto(url+'#resepsiyon')
 t.wait_for_selector('.keyPanel')
 shot('desk')
 tap('arrivals:700:31')
 shot('offer')
 assert '6.573' in detail()
 tap('issue:700:31')
 assert '312' in detail()
 shot('confirmed')
 tap('follow:700')
 t.wait_for_selector('.hmTag')
 assert '312' in t.locator('.hmTag').inner_text()
 shot('suite')
 tap('resident:700')
 tap('cityRates');tap('cityPrice:2')
 tap('arrivals');tap('resident')
 assert '6.573' in detail()
 for d in range(7,10):
  tap('nightShift:'+str(d))
  if d<9:assert t.locator('[data-cove="resident:700"]').count()==1
 assert t.locator('[data-cove="resident:700"]').count()==0
 assert '2.700' in t.locator('.keyEnd').inner_text() and '2.214' in t.locator('.keyEnd').inner_text()
 shot('night')
 tap('nightShift:10')
 t.wait_for_selector('.pkExplore')
 assert not state() or (state()['day']==1 and not state().get('city'))
 print('Three nights, fixed tariff, departure and practice isolation passed',flush=True)
 t.goto(url)
 t.reload()
 t.wait_for_selector('.pkHome')
 tap('open:apps','act');tap('open:board','act')
 t.evaluate("""()=>{const s=JSON.parse(localStorage['marea.mobile3.1'])
 s.city={supply:0,intel:0,fleet:[1,0,0],yacht:0,visits:0,ride:0,trips:0,net:0,partners:[0,0],declined:[0,0],rep:[0,0],plots:Array.from({length:3},(_,i)=>({bid:i?0:1,paid:i?0:250000,plan:i?0:3,open:i?0:1,price:0}))}
 localStorage['marea.mobile3.1']=JSON.stringify(s)}""")
 t.reload()
 tap('open:apps','act');tap('open:board','act');tap('cityWalk:0','act')
 t.wait_for_selector('[data-cove="arrivals"]')
 shot('lobby')
 tap('arrivals');tap('arrivals:100:31');tap('issue:100:31')
 key=state()['city']['plots'][0]['keys'][0]
 assert key['paidUpgrade'] and key['slot']==31 and key['id']==100
 t.reload()
 tap('open:apps','act');tap('open:board','act');tap('cityWalk:0','act')
 tap('arrivals');tap('resident')
 assert '312' in detail() and state()['cash']==1250000
 assert not errors,errors
 print('Career admission, restart and saved suite passed',flush=True)
 b.close()
