"""Prepare local PokéAPI artwork for published and optionally planned Fluent posts."""
import argparse
import csv
import io
import json
import re
import subprocess
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "source"
DATA = SOURCE / "_data/fluent_pokemon.json"
IMAGES = SOURCE / "images/fluent-pokemon"
NAMES = "https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/pokemon_species_names.csv"
ART = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{}.png"
CHAIN = re.compile(r'<nav class="fluent-evolution"[^>]*>.*?<ol>(.*?)</ol>', re.S)


def fetch(url):
    for attempt in range(3):
        try:
            with urlopen(url, timeout=20) as response:
                return response.read()
        except OSError:
            if attempt == 2:
                raise
            time.sleep(attempt + 1)


def normalize(label):
    return re.split(r"[（(]", label, maxsplit=1)[0].strip()


def download(species):
    destination = IMAGES / f"{species}.webp"
    if destination.is_file() and destination.stat().st_size:
        return
    data = fetch(ART.format(species))
    if not data.startswith(b"\x89PNG\r\n\x1a\n"):
        raise ValueError(f"PokéAPI 返回的图片无效：{species}")
    with tempfile.TemporaryDirectory(dir=IMAGES) as directory:
        preview = Path(directory) / destination.name
        subprocess.run(
            ["magick", "png:-", "-resize", "112x112", "-strip", "-quality", "88", str(preview)],
            input=data,
            check=True,
        )
        preview.replace(destination)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--plan", type=Path, help="导入器预检 JSON")
    args = parser.parse_args()
    names = set()
    for post in (SOURCE / "_posts").glob("fluent-*.md"):
        for chain in CHAIN.findall(post.read_text(encoding="utf-8")):
            names.update(normalize(label) for label in re.findall(r"<li>([^<]+)</li>", chain))
    if args.plan:
        plan = json.loads(args.plan.read_text(encoding="utf-8"))
        for part in plan["batch"]:
            names.update(normalize(label) for label in part["evolution"])
    registry = json.loads(DATA.read_text(encoding="utf-8")) if DATA.exists() else {}
    missing = names - registry.keys()
    if missing:
        rows = csv.DictReader(io.StringIO(fetch(NAMES).decode("utf-8-sig")))
        matched = {}
        for row in rows:
            name, language = row["name"], row["local_language_id"]
            if name in missing and (language == "12" or (language == "4" and name not in matched)):
                matched[name] = int(row["pokemon_species_id"])
        remaining = missing - matched.keys()
        if remaining:
            raise ValueError(f"PokéAPI 未匹配物种：{', '.join(sorted(remaining))}")
        registry.update(matched)
    IMAGES.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as executor:
        list(executor.map(download, sorted({registry[name] for name in names})))
    DATA.write_text(json.dumps(registry, ensure_ascii=False, sort_keys=True, indent=2) + "\n", encoding="utf-8")
    print(f"PokéAPI 已核对 {len(names)} 个本批及已发布物种")


if __name__ == "__main__":
    main()
