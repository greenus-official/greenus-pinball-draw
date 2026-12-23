// 크리스마스 배경음(그리너스 추가). 음원 파일 없이 Web Audio로 직접 연주한다.
// 곡은 모두 저작권 보호 기간이 끝난 옛 캐럴 멜로디이고, 편곡·음색·연주는 이 코드가 만든 것이다.
//  - 징글벨(Jingle Bells, J. Pierpont 1857)
//  - 위 위시 유 어 메리 크리스마스(We Wish You a Merry Christmas, 영국 전래곡)
//  - 고요한 밤(Stille Nacht, F. Gruber 1818)
import { impactSound } from './impactSound';

type Note = [string | null, number]; // [음이름(예: 'E5'), 박 길이], null = 쉼표
interface Song {
  title: string;
  bpm: number;
  beatsPerBar: number;
  pickup?: number; // 못갖춘마디 박 수
  melody: Note[];
  chords: string[]; // 마디마다 화음(근음)
  bells?: boolean; // 썰매 방울
}

const SONGS: Record<string, Song> = {
  jingle: {
    title: '징글벨',
    bpm: 150,
    beatsPerBar: 4,
    bells: true,
    melody: [
      ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5], ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5], ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
    ],
    chords: ['C', 'C', 'C', 'C', 'F', 'C', 'D', 'G', 'C', 'C', 'C', 'C', 'F', 'C', 'G', 'C'],
  },
  wewish: {
    title: '위 위시 유 어 메리 크리스마스',
    bpm: 170,
    beatsPerBar: 3,
    pickup: 1,
    melody: [
      ['G4', 1],
      ['C5', 1], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 1], ['A4', 1], ['A4', 1],
      ['D5', 1], ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 1], ['G4', 1], ['G4', 1],
      ['E5', 1], ['E5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 1], ['A4', 1], ['G4', 0.5], ['G4', 0.5],
      ['A4', 1], ['D5', 1], ['B4', 1], ['C5', 2], [null, 1],
    ],
    chords: ['C', 'F', 'D', 'G', 'A', 'F', 'G', 'C'],
  },
  silent: {
    title: '고요한 밤',
    bpm: 96,
    beatsPerBar: 3,
    melody: [
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['B4', 3], ['C5', 2], ['C5', 1], ['G4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1], ['C5', 3], ['E5', 3],
      ['C5', 1.5], ['G4', 0.5], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1], ['C4', 6],
    ],
    chords: ['C', 'C', 'C', 'C', 'G', 'G', 'C', 'C', 'F', 'F', 'C', 'C', 'F', 'F', 'C', 'C', 'G', 'G', 'C', 'C', 'C', 'G', 'C', 'C'],
  },
};

export const BGM_CHOICES: { id: string; title: string }[] = [
  { id: 'none', title: '없음' },
  ...Object.entries(SONGS).map(([id, s]) => ({ id, title: s.title })),
];

const NOTE_INDEX: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function freq(name: string) {
  const m = /^([A-G])(#?)(\d)$/.exec(name)!;
  const midi = 12 * (Number(m[3]) + 1) + NOTE_INDEX[m[1]] + (m[2] ? 1 : 0);
  return 440 * Math.pow(2, (midi - 69) / 12);
}
// 장3화음(D·A는 장조 화음으로 써도 캐럴에 어울린다)
const CHORD_TONES: Record<string, string[]> = {
  C: ['C3', 'E3', 'G3'], F: ['F3', 'A3', 'C4'], G: ['G3', 'B3', 'D4'], D: ['D3', 'F#3', 'A3'], A: ['A2', 'C3', 'E3'],
};

class ChristmasMusic {
  private songId = 'none';
  private timer: number | null = null;
  private bus: GainNode | null = null;
  private nextTime = 0;
  private idx = 0;
  private beat = 0; // 곡 안에서 지금까지 흐른 박
  volume = 0.28;

  get selected() {
    return this.songId;
  }

  select(id: string) {
    this.songId = SONGS[id] ? id : 'none';
  }

  /** 추첨 시작 때 부른다(사용자 클릭 안). 선택된 곡이 없으면 아무것도 안 함. */
  start() {
    this.stop(0);
    const song = SONGS[this.songId];
    const a = impactSound.audio();
    if (!song || !a) return;
    const { ctx, out } = a;
    this.bus = ctx.createGain();
    this.bus.gain.value = this.volume;
    this.bus.connect(out);
    this.nextTime = ctx.currentTime + 0.1;
    this.idx = 0;
    this.beat = 0;
    this.timer = window.setInterval(() => this.schedule(ctx, song), 25);
  }

  /** fade 초 동안 줄이며 멈춘다. */
  stop(fade = 1.2) {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    const bus = this.bus;
    this.bus = null;
    if (!bus) return;
    const ctx = bus.context;
    const t = ctx.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setValueAtTime(bus.gain.value, t);
    bus.gain.linearRampToValueAtTime(0, t + Math.max(0.01, fade));
    window.setTimeout(() => bus.disconnect(), (fade + 0.5) * 1000);
  }

  private schedule(ctx: BaseAudioContext, song: Song) {
    const spb = 60 / song.bpm;
    while (this.bus && this.nextTime < ctx.currentTime + 0.15) {
      const [name, len] = song.melody[this.idx];
      const t = this.nextTime;
      // 마디 첫 박이면 반주(베이스 + 화음)
      const pickup = song.pickup ?? 0;
      const posInSong = this.beat - pickup;
      if (posInSong >= 0) {
        const bar = Math.floor(posInSong / song.beatsPerBar + 1e-6);
        const inBar = posInSong - bar * song.beatsPerBar;
        if (Math.abs(inBar) < 1e-6) this.accompany(ctx, song, bar, t, spb);
      }
      if (name) this.bell(ctx, freq(name), t, Math.min(1.6, len * spb + 0.5), 0.32);
      if (song.bells) this.sleigh(ctx, t, len, spb);
      this.nextTime += len * spb;
      this.beat += len;
      this.idx++;
      if (this.idx >= song.melody.length) {
        this.idx = 0;
        this.beat = 0;
      }
    }
  }

  private accompany(ctx: BaseAudioContext, song: Song, bar: number, t: number, spb: number) {
    const tones = CHORD_TONES[song.chords[bar % song.chords.length]] ?? CHORD_TONES.C;
    const barLen = song.beatsPerBar * spb;
    this.soft(ctx, freq(tones[0]) / 2, t, barLen * 0.95, 0.14, 'triangle'); // 베이스
    tones.forEach((n) => this.soft(ctx, freq(n), t, barLen * 0.95, 0.045, 'sine')); // 은은한 화음
  }

  // 오르골·종 같은 멜로디 음
  private bell(ctx: BaseAudioContext, f: number, t: number, dur: number, amp: number) {
    if (!this.bus) return;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(this.bus);
    for (const [mul, a] of [[1, 1], [2, 0.25], [3.01, 0.08]] as const) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * mul;
      const og = ctx.createGain();
      og.gain.value = a;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
  }

  private soft(ctx: BaseAudioContext, f: number, t: number, dur: number, amp: number, type: OscillatorType) {
    if (!this.bus) return;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.05);
    g.gain.setValueAtTime(amp, t + dur * 0.7);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g).connect(this.bus);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  // 썰매 방울(박마다 짤랑)
  private sleigh(ctx: BaseAudioContext, t: number, len: number, spb: number) {
    const noise = impactSound.noiseBuffer();
    if (!this.bus || !noise) return;
    for (let b = 0; b < len; b += 0.5) {
      const src = ctx.createBufferSource();
      src.buffer = noise;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 7000;
      const g = ctx.createGain();
      g.gain.value = b % 1 === 0 ? 0.22 : 0.12;
      src.connect(hp).connect(g).connect(this.bus);
      src.start(t + b * spb);
    }
  }
}

export const christmasMusic = new ChristmasMusic();
