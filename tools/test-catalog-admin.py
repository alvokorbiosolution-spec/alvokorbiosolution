"""Offline browser regression check. All generated items stay in memory."""
import csv
import io
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
original = json.loads((root/'src/data/enviko-products-91.json').read_text())
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page = browser.new_page()
    page.set_default_timeout(5000)
    page.set_content((root/'tools/catalog-admin.html').read_text())
    page.locator('#file').set_input_files(root/'src/data/enviko-products-91.json')
    page.wait_for_function("document.querySelectorAll('#list option').length===112")
    def download(button):
        with page.expect_download() as event:
            page.click(button)
        return event.value.path().read_text(encoding='utf-8-sig')
    template = list(csv.reader(io.StringIO(download('#csv'))))
    assert len(template)==101
    for i,row in enumerate(template[1:]):
        row[1]='Test, "Item" '+str(i)
        row[3]='test-'+str(i)
        row[5:7]=['Natural Pigment(c2411)','Food Grade']
        row[9]='COA; MSDS'
        row[11]='Example private source'
        row[12]='food'
    def upload(data):
        buf=io.StringIO()
        csv.writer(buf).writerows(data)
        page.evaluate("document.querySelector('#note').textContent=''")
        page.locator('#file').set_input_files(dict(name='batch.csv',mimeType='text/csv',buffer=buf.getvalue().encode()))
        page.wait_for_function("document.querySelector('#note').textContent.length>0")
        return page.inner_text('#note')
    template[-1][3]='Test-0'
    assert '网址冲突' in upload(template)
    assert page.locator('#list option').count()==112
    template[-1][3]='test-99'
    assert '已载入 100 条' in upload(template)
    assert '已有编号' in upload(template)
    out=json.loads(download('#exportBtn'))
    assert out['total']==len(out['products'])==212
    assert out['products'][:112]==original['products']
    assert out['products'][-1]['certificates']==['COA','MSDS']
    assert out['products'][-1]['name']=='Test, "Item" 99'
    batch=json.loads(download('#publicBatch'))
    assert len(batch)==100 and all(item['supplier']=='' for item in batch)
    assert [item['id'] for item in batch]==[item['id'] for item in out['products'][112:]]
    assert out['products'][-1]['supplier']=='Example private source'
    page.select_option('#list','0')
    page.fill('#field_name','Changed record')
    page.click('#save')
    page.click('#publicBatch')
    assert '原有产品已修改' in page.inner_text('#note')
    print('PASS: supplier redaction and original edit guard')
    print('PASS: template, 100 new rows, duplicate rollback, original 112 unchanged, export')
    browser.close()
