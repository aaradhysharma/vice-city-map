#!/usr/bin/env python3
"""Make small WebP thumbnails for every photo in public/photos (blips 160px, grids/strips 480px).
Run after adding a photo:  python3 scripts/make_thumbs.py
Thumbs are derived from the already-clean WebP files, so no EXIF/GPS can come back."""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'photos')
SIZES = (160, 480)

for size in SIZES:
    os.makedirs(os.path.join(ROOT, 'thumbs', str(size)), exist_ok=True)
for name in sorted(os.listdir(ROOT)):
    if not name.endswith('.webp'):
        continue
    src = Image.open(os.path.join(ROOT, name)).convert('RGB')
    for size in SIZES:
        im = src.copy()
        if size == 160:
            # square-ish blip crop keeps faces of signs centred; 160px is only used inside a 34px blip
            im.thumbnail((size * 2, size * 2), Image.LANCZOS)
            w, h = im.size
            s = min(w, h)
            im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((size, size), Image.LANCZOS)
        else:
            im.thumbnail((size, size), Image.LANCZOS)
        clean = Image.new('RGB', im.size)
        clean.putdata(list(im.getdata()))
        clean.save(os.path.join(ROOT, 'thumbs', str(size), name), 'WEBP', quality=72, method=6)
print('ok')
