#!/usr/bin/env python3
"""Buat ulang js/template.js dari folder apk-template.

Pemakaian (dari folder apk-ui):  python3 tools/sync_template.py [../apk-template]
Jalankan setiap kali isi apk-template berubah, lalu commit js/template.js.
"""
import base64, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "apk-template"
FILES = ["tools/generate.py", "tools/nexa/common.py", "tools/nexa/prep.py", "tools/nexa/patch.py",
         "tools/nexa/android.py", "tools/nexa/kotlin.py", "tools/nexa/collect.py", ".github/workflows/build.yml"]

missing = [f for f in FILES if not (SRC / f).is_file()]
if missing:
    sys.exit("Berkas template tidak ditemukan di %s: %s" % (SRC, ", ".join(missing)))
body = ",\n".join('"%s":"%s"' % (f, base64.b64encode((SRC / f).read_bytes()).decode()) for f in FILES)
(ROOT / "js/template.js").write_text(
    "/* Dibuat otomatis oleh tools/sync_template.py dari apk-template. Jangan diedit manual. */\n"
    "const TPLB={\n" + body + "\n};\n", encoding="utf-8")
print("js/template.js diperbarui dari", SRC)
