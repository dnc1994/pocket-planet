#!/usr/bin/env python3
"""Joins src/ into the single self-contained page, index.html."""
import pathlib

root = pathlib.Path(__file__).resolve().parent
src = root / "src"
parts = ["core.js", "items.js", "extras.js", "game.js"]
page = (src / "head.html").read_text() + "<script>\n" + "".join((src / p).read_text() for p in parts) + "</script>\n</body>\n</html>\n"
(root / "index.html").write_text(page)
print(f"index.html: {len(page):,} bytes")
