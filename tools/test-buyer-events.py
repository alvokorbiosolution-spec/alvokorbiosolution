"""Validate previews using local events only. No CRM, GA or email requests."""
from playwright.sync_api import sync_playwright
import sys

base='http://127.0.0.1:'+str(int(sys.argv[1]))
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    p=b.new_page()
    p.set_default_timeout(8000)
    requests=[]
    def intercept(route):
        url=route.request.url
        if url.startswith(base+'/'):
            return route.continue_()
        requests.append(url.split('?')[0])
        route.abort()
    p.route('**/*',intercept)
    p.goto(base+'/contact',wait_until='networkidle')
    form=p.locator('form:has(fieldset)').first
    for k,v in [('email','test@example.invalid'),('name','Private name'),('message','Private message')]:
        form.locator('[name='+k+']').fill(v)
    form.locator('select').select_option('products')
    form.locator('button[type=submit]').click()
    form.locator('button[type=submit]').click()
    assert form.locator('a[href*="body="]').count()==0
    assert 'Private message' in form.locator('textarea[readonly]').input_value()
    assert p.evaluate('window.dataLayer')==[{'event':'inquiry_draft','kind':'contact','language':'en'}]
    p.goto(base+'/products',wait_until='networkidle')
    ui=p.locator('#selector')
    ui.locator('summary').click()
    for q in ['Ectoin','9999999-99-9']:
        ui.get_by_label('Requirements',exact=True).fill(q)
        ui.get_by_role('button',name='Compare',exact=True).click()
    assert p.evaluate('window.dataLayer')==[{'event':'catalog_compare','kind':k,'language':'en'} for k in ('results','no_results')]
    p.goto(base+'/de',wait_until='networkidle')
    p.evaluate("""()=>{
        document.addEventListener('click',e=>e.preventDefault(),{once:false});
        for(const href of ['mailto:info@alvokorbio.com?body=Private','https://wa.me/123','tel:123','/api/catalogue-download','/catalog.pdf']){
          const a=document.createElement('a');
          a.href=href;
          document.body.append(a);
          a.click();
          a.remove();
        }
    }""")
    events=p.evaluate('window.dataLayer')
    assert [e['kind'] for e in events]==['email','whatsapp','phone','catalog','pdf']
    assert all(e['language']=='de' and set(e)=={'event','kind','language'} for e in events)
    assert not any('googletagmanager' in u or 'apollo.io' in u for u in requests)
    print('PASS · 8 interactions, no sensitive fields, no tracker requests')
    p.unroute_all(behavior='wait')
    b.close()
