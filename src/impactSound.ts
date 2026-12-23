// 구슬이 부딪힐 때 나는 소리(그리너스 추가). 소리 파일 없이 Web Audio로 직접 만든다.
// - 세게 부딪힐수록 크고 밝고 조금 길게, 약하게 스치면 작고 둔하게(강약).
// - 구슬마다 음높이가 조금씩 달라서 여러 개가 부딪히면 실로폰처럼 섞인다.
// - 녹화할 때 같은 소리를 영상에도 넣을 수 있게 MediaStream 출력도 만든다.

// 펜타토닉(도 레 미 솔 라) — 아무렇게나 겹쳐도 불협화음이 적다.
const SCALE = [0, 2, 4, 7, 9];
const MIN_STRENGTH = 1.2; // 이보다 약한 충돌은 소리 안 냄(굴러가는 잔떨림)
const FULL_STRENGTH = 14; // 이 세기 이상이면 최대 음량
const MAX_PER_WINDOW = 10; // 60ms 안에 최대 소리 수(구슬이 많을 때 귀 아픔 방지)

class ImpactSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private comp: DynamicsCompressorNode | null = null;
  private streamDest: MediaStreamAudioDestinationNode | null = null;
  private noise: AudioBuffer | null = null;
  private windowStart = 0;
  private windowCount = 0;
  enabled = true;
  volume = 0.8;

  private ensure() {
    if (this.ctx) return this.ctx;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 4;
    const master = ctx.createGain();
    master.gain.value = this.volume;
    master.connect(comp);
    // 마지막 단: 충돌음·배경음이 겹쳐도 소리가 깨지지 않게 막는 리미터
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -3;
    limiter.knee.value = 0;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.001;
    limiter.release.value = 0.1;
    comp.connect(limiter);
    limiter.connect(ctx.destination);
    this.streamDest = ctx.createMediaStreamDestination();
    limiter.connect(this.streamDest);
    const n = Math.floor(ctx.sampleRate * 0.05);
    this.noise = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.004));
    this.ctx = ctx;
    this.master = master;
    this.comp = comp;
    return ctx;
  }

  /** 시작 버튼을 누를 때(사용자 동작 안에서) 불러야 브라우저가 소리를 허락한다. */
  unlock() {
    const ctx = this.ensure();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  /** 배경음 등 다른 소리가 같은 출력(스피커·녹화)으로 나가게 한다. */
  audio(): { ctx: AudioContext; out: AudioNode } | null {
    const ctx = this.ensure();
    return ctx && this.comp ? { ctx, out: this.comp } : null;
  }

  noiseBuffer(): AudioBuffer | null {
    this.ensure();
    return this.noise;
  }

  /** 녹화용 소리 스트림(영상에 소리를 같이 담을 때) */
  get stream(): MediaStream | null {
    this.ensure();
    return this.streamDest ? this.streamDest.stream : null;
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.master) this.master.gain.value = v;
  }

  /** strength = 충돌 순간 속도 변화(m/s). id = 구슬 번호(음높이). */
  play(strength: number, id: number) {
    if (!this.enabled || strength < MIN_STRENGTH) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !this.master || !this.noise) return;
    const now = ctx.currentTime;
    if (now - this.windowStart > 0.06) {
      this.windowStart = now;
      this.windowCount = 0;
    }
    if (++this.windowCount > MAX_PER_WINDOW) return;

    const k = Math.min(1, (strength - MIN_STRENGTH) / (FULL_STRENGTH - MIN_STRENGTH)); // 0~1 세기
    const gain = 0.03 + 0.5 * Math.pow(k, 1.3); // 약하면 아주 작게, 세면 크게
    const step = SCALE[id % SCALE.length] + 12 * (Math.floor(id / SCALE.length) % 2);
    const freq = 880 * Math.pow(2, step / 12) * (0.97 + Math.random() * 0.06);
    const decay = 0.05 + 0.18 * k; // 셀수록 조금 길게 울림

    // 맑은 '팅' (세기에 따라 밝기 조절)
    const osc = ctx.createOscillator();
    osc.type = k > 0.5 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0, now);
    og.gain.linearRampToValueAtTime(gain, now + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(og).connect(this.master);
    osc.start(now);
    osc.stop(now + decay + 0.02);

    // 딱 부딪히는 '톡' (짧은 잡음, 셀수록 큼)
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1800 + 2500 * k;
    bp.Q.value = 1.2;
    const ng = ctx.createGain();
    ng.gain.value = gain * (0.4 + 0.8 * k);
    src.connect(bp).connect(ng).connect(this.master);
    src.start(now);
  }
}

export const impactSound = new ImpactSound();
