interface ShapeColor {
  outline: string;
  fill: string;
  bloom: string;
  bloomRadius: number;
}

export interface ColorTheme {
  background: string;
  marbleLightness: number;
  marbleWinningBorder: string;
  skillColor: string;
  coolTimeIndicator: string;
  entity: {
    box: ShapeColor;
    circle: ShapeColor;
    polyline: ShapeColor;
  };
  rankStroke: string;
  minimapBackground: string;
  minimapViewport: string;
  winnerText: string;
  winnerOutline: string;
  winnerBackground: string;
  /** 그리너스 추가: 눈 내리는 효과 */
  snow?: boolean;
  /** 그리너스 추가: 구슬을 트리 장식 공처럼(위에 금색 고리 + 반짝임) */
  ornament?: boolean;
}
