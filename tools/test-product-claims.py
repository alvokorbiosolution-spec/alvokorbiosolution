"""Check the English product template on a local production server."""
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
from urllib.request import urlopen

base = "http://127.0.0.1:" + str(int(sys.argv[1]))
root = Path(__file__).resolve().parents[1]
items = json.loads((root / "src/data/enviko-products-91.json").read_text())["products"]
slugs = sorted({item["slug"] for item in items})


def check(slug):
    with urlopen(base + "/products/" + quote(slug), timeout=20) as response:
        page = response.read().decode()
    body = re.sub(r"<script.*?</script>", "", page, flags=re.S)
    assert 'id="sample"' in body and "<form" in body, slug
    for term in ("SGS Certified", "Free 10-50g Sample", "India Customs Ready",
                 "Fast Delivery 3-7 Days", "Request Your Free Sample",
                 "Free one-click download", "full batch inspection", "Free Test Samples"):
        assert term.casefold() not in body.casefold(), (slug, term)


with ThreadPoolExecutor(4) as pool:
    list(pool.map(check, slugs))
print("PASS", len(slugs), "English product pages with sample forms")
