"""Check an isolated baseline restore against the candidate Git HEAD."""
from pathlib import Path
import json
import subprocess
import sys

baseline = "ecc24aa5e4e5264700510cfa35a7429bf819e584"
tree = "5ad819aa0363d4eac1dc81aa41c156ba5d26741e"
candidate = Path(__file__).resolve().parents[1]
if len(sys.argv) != 2:
    sys.exit("Usage: python3 tools/check-restore.py /path/to/isolated-restore")
restore = Path(sys.argv[1]).resolve()


def git(root, *args):
    return subprocess.check_output(["git", "-C", root, *args]).decode().strip()


def require(condition, message):
    if not condition:
        sys.exit(message)


require(restore != candidate, "Use an independent restore")
require(git(restore, "rev-parse", "HEAD") == baseline, "Unexpected commit")
require(git(restore, "rev-parse", "HEAD^{tree}") == tree, "Unexpected tree")
require(git(restore, "rev-parse", "--is-shallow-repository") == "false", "Shallow clone")
require(not git(restore, "status", "--porcelain"), "Dirty restore")
git(restore, "fsck", "--full")
print("Verified commits:", git(restore, "rev-list", "--count", "HEAD"))
for folder in ["assets", "public", "src/data/blog-content.ts", "src/data/blog-articles.tsx",
               "src/data/products.json"]:
    def entries(root):
        return set(git(root, "ls-tree", "-r", "HEAD", "--", folder).splitlines())
    before, after = entries(restore), entries(candidate)
    if folder == "public":
        for name in ("Alvokor-Bio-Source-Code.txt", "Alvokor-Bio-User-Manual.md"):
            original = git(restore, "rev-parse", "HEAD:public/" + name)
            require(git(candidate, "rev-parse", "HEAD:assets/internal/" + name) == original,
                    "Changed internal document")
            require(not git(candidate, "ls-tree", "HEAD", "public/" + name), "Public copy remains")
            before = {entry for entry in before if not entry.endswith("public/" + name)}
        print("Verified 2 relocated documents")
    require(before and before <= after, "Missing or changed original files: " + folder)
    print(folder, len(before), "unchanged,", len(after - before), "added")


def catalog(root):
    return json.loads(git(root, "show", "HEAD:src/data/enviko-products-91.json"))


old, new = catalog(restore), catalog(candidate)
rows = old["products"]
require(len(rows) == 112 and new["products"][:112] == rows, "Review original rows")
require(new["total"] == len(new["products"]), "Incorrect catalog total")
print("Original records:", len(rows), "unique slugs:", len({r["slug"] for r in rows}))
for brand in ["UltiGlow™", "UltiWell®"]:
    source = git(candidate, "show", "HEAD:src/app/products/" + brand[:-1].lower() + "/[id]/page.tsx")
    require(brand in source and "UltiGlow®" not in source, "Review brand: " + brand)
    print(brand, "OK")
