"""그리너스 핀볼 추첨기 — 광고 자리 그림 만들기(로고 카드·결승선 배너). QR은 scripts/make-greenus-qr.cjs.
사용: <PIL 있는 python> -I scripts/make-greenus-assets.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets/greenus'; OUT.mkdir(parents=True, exist_ok=True)
SRC = OUT / 'crown-source.png'   # 그리너스 왕관 로고 원본(검정, 1024px)
FONT = '/System/Library/Fonts/AppleSDGothicNeo.ttc'   # index 6 Bold, 2 Medium
GREEN = (18, 92, 58)

g = Image.open(SRC).convert('L'); g = g.crop(ImageOps.invert(g).getbbox()); alpha = ImageOps.invert(g)


def logo(color, size):
    im = Image.new('RGBA', g.size, color); im.putalpha(alpha); im.thumbnail((size, size), Image.LANCZOS); return im


for name in ('preroll', 'result'):
    sz = 512; card = Image.new('RGBA', (sz, sz), (0, 0, 0, 0))
    ImageDraw.Draw(card).rounded_rectangle((0, 0, sz - 1, sz - 1), radius=int(sz * .12), fill=(255, 255, 255, 255))
    L = logo((0, 0, 0, 255), int(sz * .78)); card.alpha_composite(L, ((sz - L.width) // 2, (sz - L.height) // 2))
    card.save(OUT / f'{name}.png')

W, H = 1600, 400; b = Image.new('RGBA', (W, H), GREEN + (255,)); d = ImageDraw.Draw(b)
L = logo((255, 255, 255, 255), 330); b.alpha_composite(L, (60, (H - L.height) // 2))
# 문구(12/22 사용자): "양심적인 오리파는 그리너스"
d.text((455, 48), '양심적인 오리파는', font=ImageFont.truetype(FONT, 92, index=4), fill=(220, 240, 225))
d.text((448, 150), '그리너스', font=ImageFont.truetype(FONT, 190, index=6), fill='white')
# 오른쪽에 메인 페이지 QR(12/22 사용자 요청). QR 그림은 make-greenus-qr.cjs가 먼저 만들어 둔다
qr = Image.open(OUT / 'qr-green-bonus.png').convert('RGBA').resize((340, 340), Image.NEAREST)
pad = 14; box = Image.new('RGBA', (340 + pad * 2, 340 + pad * 2), (255, 255, 255, 255))
box.alpha_composite(qr, (pad, pad)); b.alpha_composite(box, (W - box.width - 16, (H - box.height) // 2))
b.save(OUT / 'goal.png'); print('ok', OUT)
