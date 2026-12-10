"""
Makes the smaller copies of every image that <Img> offers to browsers (srcset).

For public/images/<folder>/<name>.<ext> it writes <name>-480.<ext>, <name>-800.<ext>
and <name>-1200.<ext> (only widths smaller than the original). Run it after adding
or replacing an image:

    python scripts/optimize_images.py              # make missing/outdated copies
    python scripts/optimize_images.py --recompress # also re-save oversized originals

Needs Pillow (pip install pillow). Brand files (favicon, share image) are skipped.
"""

import os
import re
import sys

from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')
WIDTHS = (480, 800, 1200)
MAX_WIDTH = 1600  # originals wider than this are scaled down with --recompress
SKIP_DIRS = {'brand'}
VARIANT = re.compile(r'-(\d+)\.(webp|jpg|jpeg|png)$')


def save(im, path, ext):
    if ext == 'webp':
        im.save(path, 'WEBP', quality=78, method=6)
    elif ext in ('jpg', 'jpeg'):
        im.convert('RGB').save(path, 'JPEG', quality=80, optimize=True, progressive=True)
    else:
        im.save(path, optimize=True)


def main():
    recompress = '--recompress' in sys.argv
    made = 0
    for folder in sorted(os.listdir(ROOT)):
        d = os.path.join(ROOT, folder)
        if folder in SKIP_DIRS or not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            name, dot, ext = f.rpartition('.')
            ext = ext.lower()
            if not dot or ext not in ('webp', 'jpg', 'jpeg', 'png') or VARIANT.search(f):
                continue
            src = os.path.join(d, f)
            im = Image.open(src)
            im.load()
            if recompress:
                before = os.path.getsize(src)
                if im.width > MAX_WIDTH:
                    im = im.resize((MAX_WIDTH, round(im.height * MAX_WIDTH / im.width)), Image.LANCZOS)
                save(im, src, ext)
                print(f'{folder}/{f}: {before // 1024} KB -> {os.path.getsize(src) // 1024} KB, {im.width}x{im.height}')
            for w in WIDTHS:
                if w >= im.width * 0.9:
                    continue
                out = os.path.join(d, f'{name}-{w}.{ext}')
                if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src):
                    continue
                save(im.resize((w, round(im.height * w / im.width)), Image.LANCZOS), out, ext)
                made += 1
    print(f'{made} resized copies written')


if __name__ == '__main__':
    main()
