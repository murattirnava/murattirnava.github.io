"""Touch a direct stay, sell a tasting, visit venues and close the day."""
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
 tap('open:stays')
 tap('checkin:0')
 tap('open:visits')
 shot('program')
 tap('bookVisit:504:0')
 assert state()['stays'][0]['visit']['zone']==1
 assert state()['cash']==1250000
 load()
 tap('open:stays')
 tap('open:visits')
 for j,name in [(1,'dining'),(0,'chef'),(2,'spa'),(3,'pool')]:
  tap('visitFloor:'+str(j))
  t.wait_for_selector('[data-cove="desk:visits"]')
  assert ['Mutfak','Restoran','Spa','Havuz'][j] in t.locator('.cvStrip .on').inner_text()
  if j==1: assert 'Ada & Ege' in t.locator('.hmTag').inner_text()
  shot(name)
  tap('desk:visits','cove')
  print(name,flush=True)
 tap('open:apps');tap('open:close');tap('choose:1');tap('finish')
 t.get_by_text('Net katkı',exact=True).wait_for()
 assert 'visit' not in state()['stays'][0]
 assert not errors,errors
 print('Kıyı programı verified')
 b.close()
