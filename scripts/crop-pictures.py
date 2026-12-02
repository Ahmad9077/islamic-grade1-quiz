"""Crop the pictures of the final test's new lessons (2 December 2026).

Islamic education book (elibrary book 4603, section two; PDF page = printed + 3) pages are `i-NNN.png`;
the Quran book (PDF page = printed + 1) pages are `q-NN.png`. Coordinates are on 100-dpi renders;
pages are rendered at 200 dpi, so every number is doubled. The earlier tests' pictures were cut by hand.

Usage: python3 scripts/crop-pictures.py <folder of 200-dpi renders> public/pics"""
import os, sys
from PIL import Image

HI, OUT = sys.argv[1], sys.argv[2]
CROPS = {
  # الطهارة (pp. 138–144)
  'brush-teeth': ('i-141', 150, 722, 290, 862), 'toilet': ('i-141', 150, 866, 290, 1004),
  'dog': ('i-142', 130, 340, 330, 576), 'nosebleed': ('i-142', 416, 344, 616, 576),
  'mud': ('i-147', 220, 480, 368, 626),
  'detergent': ('i-147', 180, 740, 306, 868), 'shampoo': ('i-147', 358, 740, 486, 868), 'vacuum': ('i-147', 536, 740, 664, 868),
  # آداب الاستنجاء (p. 152)
  'tissue': ('i-155', 122, 808, 248, 918), 'shoe': ('i-155', 355, 810, 487, 916), 'tap': ('i-155', 571, 805, 693, 934),
  # الاحترام (p. 168)
  'respect-self': ('i-171', 500, 382, 628, 516), 'respect-elders': ('i-171', 358, 382, 486, 516),
  'respect-rules': ('i-171', 222, 382, 350, 516), 'respect-others': ('i-171', 84, 382, 212, 516),
  'greet': ('i-171', 552, 806, 702, 930), 'make-space': ('i-171', 344, 806, 508, 942), 'listen-elder': ('i-171', 124, 800, 280, 942),
  # سورة الكوثر (pp. 84, 86)
  'river-cartoon': ('q-85', 109, 544, 296, 709), 'tree': ('q-85', 307, 544, 494, 709), 'house': ('q-85', 511, 544, 697, 709),
  'camels': ('q-87', 78, 188, 298, 408), 'river': ('q-87', 314, 188, 532, 408), 'sun': ('q-87', 550, 188, 768, 408),
}
MAX = 560
for name, (page, x0, y0, x1, y1) in CROPS.items():
    im = Image.open(os.path.join(HI, f'{page}.png')).convert('RGB')
    c = im.crop((x0 * 2, y0 * 2, x1 * 2, y1 * 2))
    if max(c.size) > MAX:
        c.thumbnail((MAX, MAX), Image.LANCZOS)
    c.save(os.path.join(OUT, f'{name}.jpg'), quality=84, optimize=True, progressive=True)
print(len(CROPS), 'pictures')
