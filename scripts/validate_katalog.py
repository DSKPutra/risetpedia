#!/usr/bin/env python3
"""Validasi katalog.json Risetpedia.

Error (gagal CI): JSON tidak valid, bukan list, nama kosong/duplikat,
fields kosong, verified=True tanpa index, web terisi tapi bukan URL http(s).
Warning (tidak menggagalkan): venue tanpa web, venue verified tanpa web.
"""
import json, sys, collections
from pathlib import Path

path = Path(sys.argv[1] if len(sys.argv) > 1 else "katalog.json")
try:
    data = json.loads(path.read_text(encoding="utf-8"))
except Exception as e:
    print(f"ERROR: {path} bukan JSON valid: {e}"); sys.exit(1)
if not isinstance(data, list) or not data:
    print("ERROR: katalog harus list tidak kosong"); sys.exit(1)

errors, warnings = [], []
names = collections.Counter()
for i, v in enumerate(data):
    if not isinstance(v, dict):
        errors.append(f"[{i}] bukan objek"); continue
    name = (v.get("name") or "").strip()
    if not name:
        errors.append(f"[{i}] name kosong"); continue
    names[name.lower()] += 1
    if not v.get("fields"):
        errors.append(f"{name}: fields kosong")
    if v.get("verified") and not v.get("index"):
        errors.append(f"{name}: verified=True tapi index kosong")
    web = v.get("web")
    if web and not str(web).startswith(("http://", "https://")):
        errors.append(f"{name}: web bukan URL: {web!r}")
    if not web:
        warnings.append(f"{name}: web kosong" + (" (verified)" if v.get("verified") else ""))
for n, c in names.items():
    if c > 1:
        errors.append(f"nama duplikat x{c}: {n}")

verified = sum(1 for v in data if isinstance(v, dict) and v.get("verified"))
print(f"Total venue: {len(data)} | verified: {verified} | unverified: {len(data)-verified}")
for w in warnings: print("WARNING:", w)
for e in errors: print("ERROR:", e)
print(f"Hasil: {len(errors)} error, {len(warnings)} warning")
sys.exit(1 if errors else 0)
