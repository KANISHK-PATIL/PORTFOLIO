import { useEffect, useRef, useState } from 'react';
import './BgAudio.css';

/**
 * Floating graphic-novel background audio toggle.
 * Attempts autoplay by default and falls back cleanly to unlocking on first user interaction.
 * Drop your licensed MP3 file at: public/assets/audio/background.mp3
 */
export function BgAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const userMutedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.28;
    audio.loop = true;

    const removeUnlockListeners = () => {
      window.removeEventListener('touchend', unlock);
      window.removeEventListener('click', unlock);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };

    const tryPlay = async () => {
      if (userMutedRef.current) return;
      try {
        await audio.play();
        setMissing(false);
        setPlaying(true);
        removeUnlockListeners();
      } catch {
        // Mobile/desktop browser blocked autoplay until a valid user gesture
        setPlaying(false);
      }
    };

    const unlock = () => {
      if (userMutedRef.current) {
        removeUnlockListeners();
        return;
      }
      if (audio.paused) {
        void tryPlay();
      } else {
        removeUnlockListeners();
      }
    };

    void tryPlay();

    // iOS Safari & Android Chrome often require touchend/click rather than pointerdown
    window.addEventListener('touchend', unlock, { passive: true });
    window.addEventListener('click', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);

    return () => {
      removeUnlockListeners();
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      userMutedRef.current = true;
      audio.pause();
      setPlaying(false);
      return;
    }

    userMutedRef.current = false;
    try {
      await audio.play();
      setMissing(false);
      setPlaying(true);
    } catch {
      setMissing(true);
      setPlaying(false);
    }
  };

  return (
    <div className="bg-audio">
      <audio
        ref={audioRef}
        src="/assets/audio/background.mp3"
        preload="none"
        playsInline
        onError={() => setMissing(true)}
      />
      <button
        type="button"
        className={`bg-audio__btn ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Mute background music' : 'Play background music'}
        title={
          missing
            ? 'Add your licensed audio file at public/assets/audio/background.mp3'
            : playing
              ? 'Pause background music'
              : 'Play background music'
        }
      >
        <span className="bg-audio__bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="bg-audio__label">
          {missing ? 'ADD AUDIO' : playing ? 'SOUND ON' : 'SOUND OFF'}
        </span>
      </button>
    </div>
  );
}
