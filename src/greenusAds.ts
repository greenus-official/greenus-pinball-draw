import type { AdCreative } from './types/Ad.type';

// 그리너스 핀볼 추첨기: 광고 서버 없이 고정 소재 하나만 쓴다(house = 노출 집계를 보내지 않음).
// 그림은 scripts/make-greenus-assets.py, QR은 scripts/make-greenus-qr.cjs 로 만든다.
const preroll = new URL('../assets/greenus/preroll.png', import.meta.url).href;
const result = new URL('../assets/greenus/result.png', import.meta.url).href;
const goal = new URL('../assets/greenus/goal.png', import.meta.url).href;
const qr = new URL('../assets/greenus/qr-green-bonus.png', import.meta.url).href;

export const GREENUS_ADS: AdCreative[] = [
  {
    id: 'greenus',
    slots: ['preroll', 'goal', 'result'],
    creatives: { preroll: [preroll], goal: [goal], result: [result] },
    advertiser: '그리너스',
    tagline: '양심적인 오리파는 그리너스',
    qrImage: qr,
    linkUrl: 'https://green-bonus.com/',
    house: true,
  },
];
