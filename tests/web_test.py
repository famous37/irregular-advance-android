from playwright.sync_api import sync_playwright
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
assets=root/'app/src/main/assets'
url='https://irregular.test/index.html'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None,args=['--no-sandbox','--allow-file-access-from-files'])
 errors=[]; page=b.new_page(viewport={'width':390,'height':844})
 page.on('pageerror',lambda e: errors.append(str(e)))
 def boot(page, saved=None):
  page.set_content((assets/'index.html').read_text().replace('<script src="verbs.js"></script><script src="app.js"></script>',''))
  page.evaluate("""saved => {const values=saved||{};window.testStorage=values;Object.defineProperty(window,'localStorage',{value:{getItem:k=>values[k]||null,setItem:(k,v)=>values[k]=v}});window.NativeUpdates={check(manual){if(manual)window.receiveUpdate('available:v2.1.0')},openRelease(){window.didOpen=true}}}""",saved)
  for name in ['verbs.js','app.js']: page.add_script_tag(content=(assets/name).read_text())
  page.wait_for_selector('.navbtn')
 boot(page)
 assert page.locator('html').get_attribute('data-font')=='standard'
 assert page.locator('.bottomnav .navbtn').count()==4
 assert page.locator('.bottomnav .navbtn').evaluate_all('(buttons)=>buttons.every(b=>!b.textContent.trim() && b.getAttribute("aria-label") && b.querySelector("svg"))')
 assert page.locator('.lang-toggle').inner_text()=='EN'
 page.locator('.lang-toggle').click(); assert page.locator('html').get_attribute('lang')=='uk'
 assert page.locator('.lang-toggle').inner_text()=='UA'
 assert page.locator('.daily-summary small').evaluate_all('(nodes)=>nodes.every(n=>parseFloat(getComputedStyle(n).fontSize)>=14)')
 page.locator('.lang-toggle').click(); assert page.locator('html').get_attribute('lang')=='en'
 result=page.evaluate('''() => ({verbs:VERBS.length,cases:OET_CASES.length,invalid:OET_CASES.filter(c=>!VERBS.find(v=>v.base===c.verb)||!['past','part'].includes(c.form)||!c.sentence.includes('___')).length,unique:new Set(VERBS.map(v=>v.base)).size,empty:VERBS.filter(v=>!v.base||!v.past||!v.part||!v.uk||!v.meaning).length})''')
 for accent in ['en-us','en-gb']:
  for i in range(253):
   assert (assets/f'audio/{accent}/all/{i}.mp3').stat().st_size>0
   for n in range(3): assert (assets/f'audio/{accent}/v/{i}-{n}.mp3').stat().st_size>0
  for i in range(182): assert (assets/f'audio/{accent}/o/{i}.mp3').stat().st_size>0
 assert len(list((assets/'audio').rglob('*.mp3')))==2912
 print('AUDIO: 2912 files; all verb forms and case clips present for both accents')
 print('DATA',result); assert result=={'verbs':253,'cases':182,'invalid':0,'unique':253,'empty':0}
 def nav(t): page.locator(f'.navbtn[data-to="{t}"]').click()
 nav('verbs'); page.locator('#searchfocus').fill('write'); assert page.locator('.verbrow').count()>=1
 page.locator('.verbrow .star').first.click(); assert page.locator('.verbrow .star.on').count()>=1
 page.locator('.verbrow .vtext').first.click(); assert page.locator('.page').inner_text(); assert page.evaluate('window.appBack()')
 nav('practice'); page.locator('[data-action="start-quiz"][data-mode="typing"]').first.click(); assert page.locator('#typed').count()==1
 page.locator('#typed').fill('!!!')
 page.locator('.lang-toggle').click(); assert page.locator('html').get_attribute('lang')=='uk'; assert page.locator('#typed').input_value()=='!!!'
 page.locator('.lang-toggle').click(); assert page.locator('html').get_attribute('lang')=='en'
 page.locator('#typed').fill('!!!'); page.locator('[data-action="check"]').click(); assert page.locator('[data-action="next"]').count()==1
 page.locator('[data-action="next"]').click(); assert page.locator('#typed').count()==1
 nav('practice'); page.locator('#medicalMode').select_option('choices'); page.locator('[data-action="start-quiz"][data-mode="oet"]').first.click(); assert page.locator('.clinical-cloze').count()==1
 assert page.locator('[data-action="choose"]').count()==4
 page.locator('[data-action="choose"]').first.click(); assert page.locator('[data-action="next"]').count()==1
 nav('home'); page.locator('[data-action="start-study"]').first.click(); page.locator('[data-action="reveal-learn"]').click(); assert page.locator('.learn-forms').count()==1
 page.locator('[data-action="learn-next"]').first.click()
 page.locator('[data-action="settings"]').click(); page.locator('#lang').select_option('uk'); assert page.locator('html').get_attribute('lang')=='uk'
 page.locator('[data-action="check-update"]').click(); assert 'v2.1.0' in page.locator('.update-panel').inner_text(); page.locator('[data-action="open-release"]').click(); assert page.evaluate('window.didOpen')
 saved=page.evaluate('window.testStorage'); page.close(); page=b.new_page(viewport={'width':390,'height':844}); page.on('pageerror',lambda e: errors.append(str(e))); boot(page,saved); assert page.locator('html').get_attribute('lang')=='uk'
 for w,h in [(320,640),(390,844),(768,1024),(844,390)]:
  page.set_viewport_size({'width':w,'height':h})
  for v in ['home','verbs','practice','progress']:
   nav(v); assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(w,h,v)
   assert page.locator('.lang-toggle').bounding_box()['width']>=44
   assert page.locator('.top-act').bounding_box()['x']+44<=w
   assert page.locator('.brand').bounding_box()['x']+page.locator('.brand').bounding_box()['width']<=page.locator('.lang-toggle').bounding_box()['x']+1
   assert page.locator('.page').evaluate("(e)=>e.scrollWidth<=e.clientWidth+1"),(w,h,v,'content overflow')
   assert page.locator('.page small').evaluate_all('(nodes)=>nodes.every(n=>!n.textContent.trim()||parseFloat(getComputedStyle(n).fontSize)>=14)'),(w,h,v,'small text')
   for inset in (0,24,48):
    page.evaluate('(inset)=>window.setNativeInsets(24,0,inset,0,0)',inset)
    dock=page.locator('.bottomnav').bounding_box()
    button=page.locator('.bottomnav .navbtn').first.bounding_box()
    assert 44<=button['height']<=48 and abs(dock['y']+dock['height']-h)<=2,(w,h,v,dock)
    assert abs(button['y']+button['height']-(h-inset))<=2,(w,h,v,inset,button)
    assert page.locator('#app').bounding_box()['height']>=h-1
    for selector in ('.topbar','.bottomnav'):
     glass=page.locator(selector).evaluate("(e)=>{const s=getComputedStyle(e);return [s.backgroundColor,s.backdropFilter,s.borderRadius,s.boxShadow]}")
     assert glass[0]=='rgba(16, 29, 22, 0.68)' and 'blur(18px)' in glass[1] and glass[2]=='0px' and glass[3]=='none',(selector,glass)
    assert page.locator('.bottomnav .navbtn.active').evaluate("(e)=>getComputedStyle(e).backgroundColor")=='rgba(0, 0, 0, 0)'
    if v=='home':
     page.locator('#app').evaluate('(e)=>e.scrollTop=350')
     assert abs(page.locator('.bottomnav').bounding_box()['y']+dock['height']-h)<=2
     assert page.locator('.topbar').bounding_box()['y']==0
     page.locator('#app').evaluate('(e)=>e.scrollTop=0')
   page.evaluate('window.setNativeInsets(0,0,0,0,0)')
  page.locator('[data-action="settings"]').click(); assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  page.locator('#fontSize').select_option('extra'); assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  print('VIEWPORT',w,h,'PASS')
 assert not errors, errors
 print('PASS: data, search, favourites, details/back, typing, medical quiz, learning, localization persistence, update UI, 4 viewport sizes; no uncaught JS errors')
 b.close()
