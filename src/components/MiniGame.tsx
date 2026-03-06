"use client";

import { useState } from "react";

type Choice = "A" | "B" | "C";

const options: Array<{ id: Choice; title: string; text: string; icon: string }> = [
  { id: "A", title: "Tu mirada", text: "Me desarma bonito.", icon: "◌" },
  { id: "B", title: "Tu calma", text: "Me abraza el alma.", icon: "◎" },
  { id: "C", title: "Tu fuego", text: "Me llena de vida.", icon: "✦" },
];

export default function MiniGame() {
  const [selected, setSelected] = useState<Choice | null>(null);
  const [round, setRound] = useState(0);
  const heartIndex = round % 3;

  const reset = () => {
    setSelected(null);
    setRound((v) => v + 1);
  };

  const foundHeart =
    selected !== null && options.findIndex((option) => option.id === selected) === heartIndex;

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-(--color-accent-soft)/30 bg-(--color-surface) p-6 text-center">
      <p className="text-base leading-relaxed text-(--color-text-light) sm:text-lg">
        Te deje este mini detalle: elige un simbolo y mira lo que sale.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {options.map((option, index) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setSelected(option.id)}
            disabled={selected !== null}
            className="group cursor-pointer rounded-xl border border-(--color-accent-soft)/30 bg-[linear-gradient(145deg,#1c1438,#130f2b)] p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-(--color-accent) disabled:cursor-default"
          >
            <p className="text-xs tracking-[0.2em] text-(--color-accent-soft) uppercase">
              Opcion {option.id}
            </p>
            <p className="mt-2 text-sm text-(--color-text)">{option.title}</p>
            <p className="mt-1 text-xs text-(--color-text-light)">{option.text}</p>
            <p className="mt-3 text-xl">
              {selected === option.id ? (index === heartIndex ? "❤" : option.icon) : option.icon}
            </p>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="mt-6 rounded-xl border border-(--color-accent-soft)/25 bg-[#120f29] p-4">
          {foundHeart ? (
            <p className="text-(--color-text)">
              Eras tu. Y si, te elijo con el corazon completico.
            </p>
          ) : (
            <p className="text-(--color-text-light)">
              Que lindo igual. Aqui nadie pierde, esto es puro amor.
            </p>
          )}
        </div>
      )}

      {selected !== null && (
        <button
          type="button"
          onClick={reset}
          className="mt-4 cursor-pointer text-sm text-(--color-accent) underline decoration-(--color-accent-soft) underline-offset-4 transition-colors duration-300 hover:text-(--color-title)"
        >
          Probar otra vez
        </button>
      )}
    </div>
  );
}
