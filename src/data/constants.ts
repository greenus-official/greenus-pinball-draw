import type { ColorTheme } from '../types/ColorTheme';

export const initialZoom = 30;
export const canvasWidth = 1600;
export const canvasHeight = 900;
export const zoomThreshold = 5;
export const STUCK_DELAY = 5000;
export const winnerAreaHeight = 168;

export enum Skills {
  None,
  Impact,
}

export const DefaultEntityColor = {
  box: 'cyan',
  circle: 'yellow',
  polyline: 'white',
} as const;

export const DefaultBloomColor = {
  box: 'cyan',
  circle: 'yellow',
  polyline: 'cyan',
};

export const Themes: Record<string, ColorTheme> = {
  light: {
    background: '#eee',
    marbleLightness: 50,
    marbleWinningBorder: 'black',
    skillColor: '#69c',
    coolTimeIndicator: '#999',
    entity: {
      box: {
        fill: '#226f92',
        outline: 'black',
        bloom: 'cyan',
        bloomRadius: 0,
      },
      circle: {
        fill: 'yellow',
        outline: '#ed7e11',
        bloom: 'yellow',
        bloomRadius: 0,
      },
      polyline: {
        fill: 'white',
        outline: 'black',
        bloom: 'cyan',
        bloomRadius: 0,
      },
    },
    rankStroke: 'black',
    minimapBackground: '#fefefe',
    minimapViewport: '#6699cc',

    winnerBackground: 'rgba(255, 255, 255, 0.5)',
    winnerOutline: 'black',
    winnerText: '#cccccc',
  },
  dark: {
    background: 'black',
    marbleLightness: 75,
    marbleWinningBorder: 'white',
    skillColor: 'white',
    coolTimeIndicator: 'red',
    entity: {
      box: {
        fill: 'cyan',
        outline: 'cyan',
        bloom: 'cyan',
        bloomRadius: 15,
      },
      circle: {
        fill: 'yellow',
        outline: 'yellow',
        bloom: 'yellow',
        bloomRadius: 15,
      },
      polyline: {
        fill: 'white',
        outline: 'white',
        bloom: 'cyan',
        bloomRadius: 15,
      },
    },
    rankStroke: '',
    minimapBackground: '#333333',
    minimapViewport: 'white',
    winnerBackground: 'rgba(0, 0, 0, 0.5)',
    winnerOutline: 'black',
    winnerText: 'white',
  },
  // 그리너스 추가: 크리스마스 테마(밤하늘 + 눈 + 빨강·초록·금색 장애물 + 장식 공 구슬)
  christmas: {
    background: '#07142b',
    marbleLightness: 62,
    marbleWinningBorder: '#ffd54f',
    skillColor: '#fff3c4',
    coolTimeIndicator: '#ff5252',
    entity: {
      box: {
        fill: '#ff4d4d',
        outline: '#ff4d4d',
        bloom: '#ff1f1f',
        bloomRadius: 14,
      },
      circle: {
        fill: '#ffd54f',
        outline: '#ffd54f',
        bloom: '#ffb300',
        bloomRadius: 16,
      },
      polyline: {
        fill: '#7dffa8',
        outline: '#7dffa8',
        bloom: '#19d36b',
        bloomRadius: 14,
      },
    },
    rankStroke: '',
    minimapBackground: '#0d2240',
    minimapViewport: '#ffd54f',
    winnerBackground: 'rgba(7, 20, 43, 0.6)',
    winnerOutline: 'black',
    winnerText: '#fff7e0',
    snow: true,
    ornament: true,
  },
};
