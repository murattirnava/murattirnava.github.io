"""Run every discovery link in one isolated browser context. Opening is only navigation coverage."""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 t=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.set_default_timeout(45000)
 t.goto('http://127.0.0.1:8080/mobile/#kesfet')
 t.wait_for_selector('.pkExplore')
 actions=t.locator('.pkExplore .pkLink').evaluate_all('(list)=>list.map(e=>e.dataset.act)')
 scenes={'practice':'#builder','duty':'#duty','mainHotel':'#builder','cove':'#builder','foyer':'#builder','night':'#reception','dinner':'#supper','city':'#drive','city:1':'#drive','walk':'#app.walk','reef':'#reef','dismiss':'#app:not(.open)'}
 for a in sorted(actions,key=lambda a:a in scenes):
  target=t.locator('.pkExplore .pkLink[data-act="'+a+'"]')
  target.tap()
  if a in scenes:
   t.wait_for_selector(scenes[a])
  else:
   assert t.locator('.pkExplore').count()==0,a
   assert len(t.locator('#panel #body').inner_text())>15,a
  assert not errors,(a,errors)
  print('ok',a,flush=True)
  if a in scenes:t.reload()
  else:t.evaluate("""document.querySelector('#head [data-act="open:phone"]')?.click()""")
  if not t.locator('.pkExplore').count():
   if not t.locator('.pkHome').count():t.reload()
   if not t.locator('.pkExplore').count():t.locator('[data-act="open:apps"]').last.tap()
  t.wait_for_selector('.pkExplore')
 assert len(actions)==44
 b.close()
