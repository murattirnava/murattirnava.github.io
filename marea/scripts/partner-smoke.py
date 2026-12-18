"""Verify operator reply, signature, journal and day-end remittance."""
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
 tap('open:partner')
 tap('option:deposit:80')
 tap('option:fee:-2')
 tap('option:lag:14')
 assert t.locator('[data-act="acceptMandate"]').is_disabled()
 shot('counter')
 tap('counterOffer:1')
 assert t.locator('[data-act="acceptMandate"]').is_enabled()
 tap('acceptMandate')
 c=state()['contracts'][0]
 assert [c['deposit'],c['eb'],c['commission']]==[50,15,9]
 assert state()['cash']==1250000+c['advance']
 load()
 tap('open:apps');tap('open:close');tap('choose:1');tap('finish')
 t.get_by_text('Acente mutabakatı',exact=True).wait_for()
 assert state()['bills']==[dict(day=15,amount=c['q']*c['net']-c['advance']//28)]
 assert not errors,errors
 print('Signed counter, cash, reload, report, first invoice passed')
 b.close()
