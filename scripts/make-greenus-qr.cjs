// 그리너스 메인 페이지 QR. 사용: npm i --no-save qrcode@1.5.4 && node scripts/make-greenus-qr.cjs
const QR = require('qrcode');
QR.toFile(__dirname + '/../assets/greenus/qr-green-bonus.png', 'https://green-bonus.com/',
  { width: 512, margin: 2, errorCorrectionLevel: 'M' }, (e) => { if (e) throw e; console.log('qr ok'); });
