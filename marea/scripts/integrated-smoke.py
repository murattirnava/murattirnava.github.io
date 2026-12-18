"""Touch the joined career. Runs on an isolated origin and uses a local fixture for home ownership."""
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
 shot('home3')
 tap('open:apps')
 assert t.locator('.pkExplore .pkLink').count()==44
 assert t.locator('.pkExplore [data-act=practice]').count()==1
 shot('hub')
 for p in ['board','life','stays','apps','partner']:
  for w,h in [(667,375),(844,390),(932,430),(390,844)]:
   t.set_viewport_size(dict(width=w,height=h))
   if not t.locator('.pkExplore').count():tap('open:apps')
   if p!='apps':tap('open:'+p)
   assert t.locator('.pkMain').evaluate('(e)=>e.scrollWidth-e.clientWidth')<=2,(w,h,p)
 t.set_viewport_size(dict(width=844,height=390))
 tap('open:phone');tap('open:stays')
 shot('desk')
 tap('checkin:0')
 assert state()['stays'][0]['no']==504
 tap('treat:504')
 assert state()['cash']==1249240
 shot('guest')
 load()
 tap('open:partner');tap('option:flex:4');tap('option:release:2');tap('option:lag:7')
 tap('acceptMandate');tap('stopSale')
 assert state()['contracts'][0]['stop']
 tap('stopSale')
 assert not state()['contracts'][0]['stop']
 shot('contract')
 tap('open:apps');tap('open:life');tap('personal:0')
 assert state()['personal']['balance']==33000 and state()['personal']['car']==1
 shot('life')
 print('44 links, layouts, check-in, gift, contract, stop sale, wallet passed',flush=True)
 tap('open:phone');tap('open:stays');tap('mainHotel:504')
 t.wait_for_selector('.hmTag')
 assert 'Ada & Ege' in t.locator('.hmTag').inner_text()
 shot('room504')
 tap('desk:stays','cove')
 tap('dinner')
 tap('hire:0','meal')
 assert state()['supper']['plan']['guests'][0]['room']==504
 shot('supper3')
 load()
 tap('open:apps');tap('cove')
 tap('review','cove')
 tap('projectRate:1','cove')
 assert state()['bays'][0]['rate']==1
 tap('build','cove')
 assert state()['bays'][0]['live']
 print('504 visit, dinner manifest, design, project pricing and build passed',flush=True)
 load()
 t.evaluate("""()=>{let s=JSON.parse(localStorage["marea.mobile3.1"])
 s.personal.items=[1,1,1];localStorage["marea.mobile3.1"]=JSON.stringify(s)}""")
 load()
 tap('open:apps');tap('open:life');tap('personal:6')
 tap('residence');t.wait_for_selector('[data-cove="desk:life"]')
 t.wait_for_timeout(850)
 assert 'Salon' in t.locator('.cvStrip .on').inner_text()
 shot('villa')
 tap('desk:life','cove')
 assert state()['personal']['decor']==2
 assert not errors,errors
 print('Private residence and saved decor passed')
 b.close()
