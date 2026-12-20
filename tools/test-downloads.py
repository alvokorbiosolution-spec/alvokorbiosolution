"""Validate local buyer downloads and internal file isolation."""
from io import BytesIO
from pathlib import Path
import re
import sys
from urllib.error import HTTPError
from urllib.request import urlopen
from xml.etree.ElementTree import fromstring
from zipfile import ZipFile

base = 'http://127.0.0.1:' + str(int(sys.argv[1]))
root = Path(__file__).resolve().parents[1]
for name in ('Alvokor-Bio-Source-Code.txt', 'Alvokor-Bio-User-Manual.md'):
    assert not (root/'public'/name).exists()
    try:
        urlopen(base+'/'+name)
    except HTTPError as error:
        assert error.code == 404
    else:
        raise AssertionError('Internal document still served')
pdf = 'Alvokorbiosolution-Product-Catalogue-2026.pdf'
assert urlopen(base+'/'+pdf).read() == (root/'public'/pdf).read_bytes()
data = (root/'src/data/brand-catalogue.ts').read_text()
names = re.findall(r"name: '(Ulti[^']+)'", data)
assert len(names) == 114
for query, brand in [('', 'Alvokor'), ('?brand=ultiglow', 'UltiGlow')]:
    with urlopen(base+'/api/catalogue-download'+query) as response:
        assert brand+'-Product-Catalogue-2026.docx' in response.headers['Content-Disposition']
        with ZipFile(BytesIO(response.read())) as doc:
            assert doc.testzip() is None
            xml = fromstring(doc.read('word/document.xml'))
    rows = [n.text for n in xml.findall('.//{*}t') if (n.text or '').startswith('Ulti')]
    expected = [n for n in names if not query or n.startswith('UltiGlow™')]
    assert rows[1:] == expected, (len(rows),len(expected))
    print(brand, len(expected), 'product names matched')
print('PASS PDF identical and internal files inaccessible')
