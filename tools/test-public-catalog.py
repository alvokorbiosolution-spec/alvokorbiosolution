"""Check a clean Next production build for serialized sourcing fields."""
from pathlib import Path
import re

build = Path(__file__).resolve().parents[1]/'.next'
chunks = list((build/'static').rglob('*.js'))
pages = list((build/'server/app').rglob('*.html'))
payloads = list((build/'server/app').rglob('*.rsc'))
assert chunks and pages and payloads, 'Run pnpm run build first'
pattern = re.compile(rb'["\x27]supplier["\x27]\s*:|Alvokorbiosolution Internal Product Catalog')
for file in chunks + pages + payloads:
    if pattern.search(file.read_bytes().replace(b'\x5c', b'')):
        raise SystemExit('Internal catalog fields found in '+str(file.relative_to(build)))
print('PASS: no supplier keys or internal source label in',len(chunks),'scripts,',len(pages),'HTML files and',len(payloads),'RSC files')
