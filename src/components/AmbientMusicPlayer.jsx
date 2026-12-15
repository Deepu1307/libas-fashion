import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

// Lush Romantic Bollywood-inspired Acoustic Piano & Warm String Pad Progression
// Chords: Fmaj7 -> G6 -> Em7 -> Am9 (warm, uplifting, boutique fashion lounge feel)
const CHORD_PROGRESSION = [
  {
    bass: 174.61, // F3
    pad: [261.63, 329.63, 440.0], // C4, E4, A4
    melody: [349.23, 440.0, 523.25, 659.25, 523.25, 440.0], // F4, A4, C5, E5, C5, A4
  },
  {
    bass: 196.0, // G3
    pad: [293.66, 392.0, 493.88], // D4, G4, B4
    melody: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88], // G4, B4, D5, E5, D5, B4
  },
  {
    bass: 164.81, // E3
    pad: [246.94, 329.63, 392.0], // B3, E4, G4
    melody: [329.63, 392.0, 493.88, 587.33, 493.88, 392.0], // E4, G4, B4, D5, B4, G4
  },
  {
    bass: 220.0, // A3
    pad: [261.63, 329.63, 493.88], // C4, E4, B4
    melody: [440.0, 523.25, 659.25, 783.99, 659.25, 523.25], // A4, C5, E5, G5, E5, C5
  },
];

export default function AmbientMusicPlayer({ lang }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const chordIdxRef = useRef(0);
  const stepIdxRef = useRef(0);

  const stopEngine = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && masterGainRef.current) {
      const ctx = audioCtxRef.current;
      masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
      setTimeout(() => {
        if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
          audioCtxRef.current.suspend().catch(() => {});
        }
      }, 550);
    }
    setIsPlaying(false);
  };

  const playFeltPianoNote = (ctx, master, freq, duration = 2.2, volume = 0.14) => {
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    // Gentle octave shimmer for felt-piano warmth
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(360, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  };

  const playWarmPadChord = (ctx, master, chord) => {
    const now = ctx.currentTime;
    const duration = 3.8;

    // Warm bass + string pad triad
    [chord.bass, ...chord.pad].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(idx === 0 ? 320 : 750, now);

      const peak = idx === 0 ? 0.09 : 0.035;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.8);
      gain.gain.linearRampToValueAtTime(peak * 0.7, now + 2.6);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    });
  };

  const startEngine = async () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtxRef.current) {
      const ctx = new AudioContextClass();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Soft hall reverb-style delay
      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.42;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.32;

      master.connect(ctx.destination);
      master.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(ctx.destination);

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
    masterGainRef.current.gain.linearRampToValueAtTime(0.65, ctx.currentTime + 1.0);

    if (!timerRef.current) {
      const tick = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
        const chord = CHORD_PROGRESSION[chordIdxRef.current];
        const step = stepIdxRef.current;

        if (step === 0) {
          playWarmPadChord(audioCtxRef.current, masterGainRef.current, chord);
        }

        const melodyFreq = chord.melody[step];
        playFeltPianoNote(audioCtxRef.current, masterGainRef.current, melodyFreq, 1.9, 0.13);

        stepIdxRef.current += 1;
        if (stepIdxRef.current >= chord.melody.length) {
          stepIdxRef.current = 0;
          chordIdxRef.current = (chordIdxRef.current + 1) % CHORD_PROGRESSION.length;
        }
      };

      tick();
      timerRef.current = setInterval(tick, 650);
    }

    setIsPlaying(true);
  };

  useEffect(() => {
    const handleFirstGesture = (e) => {
      if (e.target?.closest?.('[data-music-toggle]')) return;
      if (!userMuted && !isPlaying) {
        startEngine();
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleMusic = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      setUserMuted(true);
      stopEngine();
    } else {
      setUserMuted(false);
      startEngine();
    }
  };

  const label =
    lang === 'hi'
      ? isPlaying
        ? 'संगीत बंद करें'
        : 'मधुर संगीत चलाएँ'
      : isPlaying
      ? 'Music On'
      : 'Play Music';

  return (
    <button
      type="button"
      data-music-toggle="true"
      onClick={toggleMusic}
      aria-label={label}
      style={{
        position: 'fixed',
        left: 18,
        bottom: 18,
        zIndex: 150,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '11px 16px',
        borderRadius: '999px',
        border: '1px solid rgba(200, 155, 75, 0.45)',
        background: isPlaying ? 'var(--bg-plum-deep)' : 'rgba(25, 10, 23, 0.88)',
        color: 'var(--accent-gold-light)',
        fontSize: '0.78rem',
        fontWeight: 600,
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        boxShadow: '0 12px 28px rgba(17, 7, 15, 0.28)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {isPlaying ? <Volume2 size={16} /> : userMuted ? <VolumeX size={16} /> : <Music size={16} />}
      <span>{label}</span>
    </button>
  );
}
