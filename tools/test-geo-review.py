"""No network, no real visibility measurements."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    p=b.new_page()
    p.set_default_timeout(4000)
    p.route('**/*',lambda r:r.abort())
    p.set_content(Path(__file__).with_name('geo-review.html').read_text())
    assert p.locator('#summary tr').count()==8
    assert p.locator('#query option').count()==8
    assert p.inner_text('#summary').count('未测')==16
    row=dict(date='2025-01-01',mode='mock',market='test',mention='否',cite='否',url='',note='',evidence='simulated',platform='ChatGPT',query='Q1',accuracy='不适用',round='基线')
    after=dict(row,round='修订后',mention='是',cite='是',url='https://www.alvokorbiosolution.com/products')
    def upload(items):
        p.evaluate("document.querySelector('#msg').textContent=''")
        p.locator('#import').set_input_files(dict(name='test.json',mimeType='application/json',buffer=json.dumps(dict(version=1,rows=items)).encode()))
        p.wait_for_function("document.querySelector('#msg').textContent.length>0")
    upload([row,after,dict(after,query='B1'),dict(row,query='Q2'),dict(row,mode='other')])
    first=p.locator('#summary tr').first.inner_text()
    assert '2/6' in first and '1/6' in first and first.count('100.0 个百分点')==2
    upload([row]);assert '未覆盖' in p.inner_text('#msg')
    upload([dict(after,query='Q3',url='https://alvokorbiosolution.com.example.com/')])
    assert '真实官网' in p.inner_text('#msg')
    with p.expect_download() as download:p.click('#export')
    assert len(json.loads(download.value.path().read_text())['rows'])==5
    print('PASS · eight platforms, matching conditions, brand exclusion, duplicates, source domain, export')
    b.close()
