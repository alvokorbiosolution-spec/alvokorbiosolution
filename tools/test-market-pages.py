"""Run against a local production build. No email applications are opened."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json,re,sys,html
from urllib.parse import quote,unquote,urlsplit
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

local='http://127.0.0.1:'+str(int(sys.argv[1]))
items=json.loads((Path(__file__).resolve().parents[1]/'src/data/enviko-products-91.json').read_text())['products']
groups={p['slug']:[q for q in items if q['slug']==p['slug']] for p in items}
def get(path):
    with urlopen(local+quote(path),timeout=30) as r:
        assert r.status==200
        return html.unescape(r.read().decode())

def validate(slug):
    paths={m:'/'+m+'/products/'+slug for m in ('de','es','fr')}
    paths['en']='/products/'+slug
    for lang,path in paths.items():
        s=get(path)
        links={m.lower():unquote(urlsplit(h).path) for m,h in re.findall(r'<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"',s,re.I)}
        assert all(links.get(m)==v for m,v in paths.items()),(path,links)
        if lang=='en':continue
        assert re.search(r'<article[^>]* lang="'+lang+'"',s)
        for item in groups[slug]:
            assert 'id="ref-'+str(item['id'])+'"' in s,(path,item['id'])
            assert item['name'] in s and item['cas'] in s
            assert ' · '+str(item['id']) in unquote(s)
with ThreadPoolExecutor(4) as executor:
    list(executor.map(validate,groups))
print('PASS',len(groups),'groups with four alternate URLs,',3*len(items),'localized references')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    p=b.new_page(viewport={'width':360,'height':800})
    p.set_default_timeout(9000)
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(local+'/') else r.abort())
    for lang in ('de','es','fr'):
        p.goto(local+'/'+lang,wait_until='networkidle')
        assert p.locator('article a[href*="#ref-"]').count()==len(items)
        p.locator('article a[href$="#ref-55"]').click()
        detail=p.locator('#ref-55')
        detail.locator('summary').click()
        assert 'High MW' in detail.locator('textarea').input_value()
        assert p.evaluate('document.documentElement.scrollWidth')==360
        assert p.locator('article').first.get_attribute('lang')==lang
        assert p.locator('html').get_attribute('lang')==lang
        assert p.locator('header').locator('..').get_attribute('lang')==lang
        assert p.locator('header a[href="#contact"]').inner_text()=={'de':'Kontakt','fr':'Contact','es':'Contacto'}[lang]
        assert detail.locator('a[href*="body="]').get_attribute('href').startswith('mailto:info@alvokorbio.com?')
        p.locator('header a[href="#contact"]').click()
        p.wait_for_url('**#contact')
        assert p.locator('footer a[href^="mailto:"]').count()==2
        p.locator('header a[href$="#colors"]').click()
        p.wait_for_url(local+'/'+lang+'#colors')
        p.locator('#colors').wait_for()
        assert p.evaluate('document.documentElement.scrollWidth')==360
        p.locator('article nav a[lang="en"]').click()
        p.wait_for_url(local+'/products')
        p.wait_for_function("document.documentElement.lang === 'en'")
        assert p.locator('header a[href="/catalogue"]').count()>0
    print('PASS: mobile catalog and localized inquiry for second variant')
    p.unroute_all(behavior='wait')
    b.close()
