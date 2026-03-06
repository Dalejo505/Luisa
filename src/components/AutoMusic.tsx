"use client";

import { useRef, useState } from "react";

export default function AutoMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  const startExperience = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setStarted(true);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        className="hidden"
      >
        <source src="/audio/baile-inolvidable.mp3" type="audio/mpeg" />
        Tu navegador no puede reproducir audio HTML5.
      </audio>

      {!started && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090714]/85 px-6 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-(--color-accent-soft)/35 bg-(--color-surface) p-7 text-center shadow-[0_20px_55px_rgba(0,0,0,0.45)]">
            <p className="text-xs tracking-[0.25em] text-(--color-accent-soft) uppercase">
              Antes de entrar
            </p>
            <h2
              className="mt-3 text-3xl text-(--color-title)"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Dale play y entremos juntos
            </h2>
            <p className="mt-3 text-sm leading-7 text-(--color-text-light)">
              Quiero que esta cancion te acompane desde el primer segundo.
            </p>
            <button
              type="button"
              onClick={startExperience}
              className="mt-6 inline-flex items-center rounded-full border border-(--color-accent) bg-linear-to-r from-(--color-rose) to-(--color-accent) px-6 py-2.5 text-sm font-medium text-[#130f2b] transition-transform duration-300 hover:scale-[1.02]"
            >
              Empezar
            </button>
            {failed && (
              <p className="mt-3 text-xs text-(--color-text-light)">
                Si no sono esta vez, vuelve a tocar y listo.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
