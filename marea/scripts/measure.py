"""Measure submitted WebGL frames in a test browser. Does not estimate real device thermals."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME"), args=["--enable-unsafe-swiftshader","--use-angle=swiftshader"])
    for quality in range(4):
        tab = browser.new_page(viewport={"width":844,"height":390}, device_scale_factor=2, has_touch=True, is_mobile=True)
        tab.add_init_script("""
          localStorage.setItem("mareamobile.quality", "%d")
          let last = -1
          window.framesSent = []
          const proto = WebGL2RenderingContext.prototype
          for(const key of ['drawElements','drawElementsInstanced','drawArrays','drawArraysInstanced']){
            const fn=proto[key]
            proto[key]=function(...args){
              const t=document.timeline.currentTime
              if(this.canvas.id==='cvWorld' && t!==last){
                last=t
                framesSent.push(performance.now())
              }
              return fn.apply(this,args)
            }
          }
        """ % quality)
        tab.goto("http://127.0.0.1:8080/mobile/#lobi")
        tab.wait_for_function("framesSent.length>=5", timeout=60000)
        tab.evaluate("framesSent.length=0")
        tab.wait_for_timeout(10000)
        print(quality,tab.evaluate("""()=>{
          const canvas=document.querySelector('#cvWorld')
          const gl=canvas.getContext('webgl2')
          const info=gl.getExtension('WEBGL_debug_renderer_info')
          const ms=framesSent.at(-1)-framesSent[0]
          return {n:framesSent.length, ms, fps:(framesSent.length-1)*1000/ms,
            buffer:[canvas.width,canvas.height],
            heap:performance.memory?.usedJSHeapSize, renderer:info&&gl.getParameter(info.UNMASKED_RENDERER_WEBGL)}
        }"""),flush=True)
        tab.close()
    browser.close()
