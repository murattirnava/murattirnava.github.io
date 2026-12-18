"""Design a site, then use a synthetic city deed to test the parking handoff."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 t=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.set_default_timeout(35000)
 def tap(a,attr='act'):
  t.locator('[data-'+attr+'="'+a+'"]:visible').last.tap()
 def state():
  return t.evaluate('JSON.parse(localStorage["marea.mobile3.1"])')
 def shot(name):
  if os.getenv('SHOTS'):
   t.wait_for_timeout(450)
   t.screenshot(path=str(Path(os.environ['SHOTS'])/(name+'.png')))
 def load():
  t.reload()
  t.wait_for_selector('.pkHome')
 t.goto('http://127.0.0.1:8080/mobile/')
 t.wait_for_selector('.pkHome')
 t.on('console',lambda x:errors.append(x.text[:200]) if x.type=='error' and 'THREE' in x.text else None)
 def c(k):
  tap(k,'cove')
 tap('open:apps');tap('cove')
 c('plans');c('preset:4')
 assert state()['bays'][0]['draft']['extraFloors'][0]==2
 shot('panorama')
 c('plans');c('studio');c('block:0');c('height:5')
 assert state()['bays'][0]['draft']['extraFloors'][0]==3
 assert state()['cash']==1250000
 shot('studio')
 c('cancel');c('undo')
 assert state()['bays'][0]['draft']['extraFloors'][0]==2
 c('redo');c('plans');c('studio');c('penthouse')
 t.wait_for_selector('[data-cove="room:-1"]')
 t.locator('.cvStrip .on',has_text='143').wait_for()
 assert '143' in t.locator('.cvStrip .on').inner_text()
 shot('suite')
 print('Panorama, tower, undo and suite 143 passed',flush=True)
 load()
 assert state()['bays'][0]['draft']['extraFloors'][0]==3
 t.evaluate("""()=>{const s=JSON.parse(localStorage['marea.mobile3.1'])
 s.city={supply:0,intel:0,fleet:[1,0,0],yacht:0,visits:0,ride:0,trips:0,net:0,partners:[0,0],declined:[0,0],rep:[0,0],plots:Array.from({length:3},(_,i)=>({bid:i?0:1,paid:i?0:250000,plan:i?0:3,open:i?0:1,price:0}))}
 localStorage['marea.mobile3.1']=JSON.stringify(s)}""")
 load()
 tap('open:apps');tap('open:board');tap('cityWalk:0')
 c('levels')
 assert t.locator('.hmFloor').count()==7
 shot('cityRooms')
 c('cityRates');c('cityPrice:2')
 assert state()['city']['plots'][0]['price']==1
 shot('rates')
 c('cancel');c('levels');c('level:6');c('room:5')
 t.wait_for_selector('.hmTag')
 assert '312' in t.locator('.hmTag').inner_text()
 shot('312')
 c('levels');c('returnCar')
 t.wait_for_selector('[data-road="enterCity"]')
 shot('park')
 tap('enterCity','road')
 t.wait_for_selector('[data-cove="returnCar"]')
 assert state()['cash']==1250000 and state()['city']['visits']==0
 assert not errors,errors
 print('City 32 rooms, pricing, 312, car and lobby passed')
 b.close()
