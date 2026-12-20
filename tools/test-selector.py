"""Run against a local build. Block third-party requests and never send a draft."""
from playwright.sync_api import sync_playwright
import sys
host = 'http://127.0.0.1:' + str(int(sys.argv[1]))
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':390,'height':840})
    page.set_default_timeout(8000)
    page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(host+'/') else r.abort())
    page.goto(host+'/products',wait_until='networkidle')
    ui=page.locator('#selector')
    ui.locator('summary').click()
    def search(q, grade='', minimum='', doc=''):
        ui.get_by_label('Requirements',exact=True).fill(q)
        ui.get_by_label('Required grade').select_option(grade)
        ui.get_by_label('Minimum purity').fill(minimum)
        ui.get_by_label('Listed document').select_option(doc)
        ui.get_by_role('button',name='Compare',exact=True).click()
        ui.locator('[role=status]').first.wait_for()
        return ui.locator('input[type=checkbox]').count()
    assert search('96702-03-3','Cosmetic Grade','98','HALAL')==1
    assert search('96702-03-3','Food Grade')==0
    assert search('9999999-99-9 powder')==0
    assert search('Ectoin 99%')==0
    assert search('Ectoin',doc='KOSHER')==0
    assert search('natural pigment powder')==5
    assert not ui.get_by_label('Listed document').locator('option[value=Powder],option[value=Liquid]').count()
    for i in range(3): ui.locator('input[type=checkbox]').nth(i).check()
    assert ui.locator('input[type=checkbox]').nth(3).is_disabled()
    for key,value in [('market','Spain'),('company','Test'),('application','Product review'),('quantity','25 kg'),('email','buyer@example.invalid')]:
        ui.locator('[name='+key+']').fill(value)
    ui.get_by_role('button',name='Prepare inquiry').click()
    draft=ui.get_by_label('Inquiry draft').input_value()
    assert draft.count('Ref. ')==3 and '25 kg' in draft and 'Spain' in draft
    assert page.url==host+'/products'
    assert page.evaluate('document.documentElement.scrollWidth')==390
    print('PASS: CAS, grade, purity, documents, three-item limit, draft, mobile width')
    page.add_init_script("""
      Object.defineProperty(window,'LanguageModel',{value:{
        availability:async()=>'available',
        create:async()=>({prompt:async(text)=>{
          window.reviewInput=text;
          return window.badOutput?'["unknown"]':'["assay","destination"]';
        },destroy:()=>{}})
      }});
    """)
    page.reload(wait_until='networkidle')
    if not ui.evaluate('e=>e.open'):ui.locator('summary').click()
    assert search('Ectoin')==1
    ui.locator('input[type=checkbox]').check()
    ui.locator('input[name=email]').fill('private@example.invalid')
    ai=ui.get_by_role('button',name='Check missing requirements with on-device AI')
    ai.click()
    ui.get_by_text('What minimum assay and test method are required?').wait_for()
    assert 'private@example.invalid' not in page.evaluate('window.reviewInput')
    page.evaluate('window.badOutput=true')
    ai.click()
    ui.get_by_text('Review unavailable.',exact=False).wait_for()
    print('PASS: simulated model, constrained output, no email in input')
    page.unroute_all(behavior='wait')
    browser.close()
