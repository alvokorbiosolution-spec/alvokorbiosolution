"""Check localized sourcing pages without launching a mail client."""
import sys
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

local = 'http://127.0.0.1:' + str(int(sys.argv[1]))
site = 'https://www.alvokorbiosolution.com'
paths = {'en': '/about', 'de': '/de/about', 'es': '/es/about', 'fr': '/fr/about'}
with urlopen(local+'/sitemap.xml') as response:
    sitemap = response.read().decode()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 320, 'height': 800})
    page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(local+'/') else route.abort())
    for lang, path in paths.items():
        assert sitemap.count('<loc>'+site+path+'</loc>') == 1
        assert page.goto(local+path, wait_until='networkidle').status == 200
        assert page.locator('link[rel=canonical]').get_attribute('href') == site+path
        for code, alternate in {**paths, 'x-default': paths['en']}.items():
            assert page.locator(f'link[hreflang="{code}"]').get_attribute('href') == site+alternate
        if lang == 'en':
            assert page.locator('main nav a[lang]').count() == 3
            continue
        assert page.locator('html').get_attribute('lang') == lang
        assert page.evaluate('document.documentElement.scrollWidth') == 320
        assert page.locator('article ol li').count() == 3
        assert page.locator(f'footer a[href="{path}"]').count() == 1
        email = urlsplit(page.locator('article a[href^="mailto:"]').get_attribute('href'))
        assert email.path == 'info@alvokorbio.com'
        assert parse_qs(email.query)['body'][0].count(' — ') == 5
        print(lang, 'OK')
    browser.close()
print('PASS four canonicals, reciprocal alternates, sitemap and three unsent drafts')
