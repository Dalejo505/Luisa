"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Photo {
  src: string;
  alt: string;
  caption: string;
  tone: string;
}

const photos: Photo[] = [
  { src: "/photos/Luisa1.jpeg", alt: "Cena juntos", caption: "Tu sonrisa esa noche", tone: "Que momento tan lindo" },
  { src: "/photos/Luisa2.jpeg", alt: "Selfie en luces", caption: "Risa que enamora", tone: "Tu energia me encanta" },
  { src: "/photos/Luisa3.jpeg", alt: "Foto en piedra", caption: "Mirada que me calma", tone: "Tu y yo, bien cerquita" },
  { src: "/photos/Luisa4.jpeg", alt: "En columpios de playa", caption: "Nuestro pedazo de mar", tone: "Respirar contigo" },
  { src: "/photos/Luisa5.jpeg", alt: "Foto con cartel I love you", caption: "Te quiero asi, de frente", tone: "Sin esconder nada" },
  { src: "/photos/Luisa6.jpeg", alt: "Foto en parque con perro", caption: "Plan simple, corazon lleno", tone: "Asi me gustas" },
  { src: "/photos/Luisa7.jpeg", alt: "Foto en Paris", caption: "Postal favorita", tone: "Nos vimos hermosos" },
  { src: "/photos/Luisa8.jpeg", alt: "Foto en playa tropical", caption: "Aventura con amor", tone: "Libres y felices" },
  { src: "/photos/Luisa9.jpeg", alt: "Selfie en evento", caption: "Ese abrazo me puede", tone: "Siempre contigo" },
  { src: "/photos/Luisa10.jpeg", alt: "Foto sonriendo en mirador", caption: "Tu alegria me prende", tone: "Mi foto top" },
  { src: "/photos/Luisa11.jpeg", alt: "Foto de noche con torre", caption: "Noche para recordar", tone: "Que bonito lo nuestro" },
];

export default function PhotoGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleItems((prev) => new Set([...prev, index]));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -30px 0px" },
    );

    const items = containerRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <div
            key={index}
            data-index={index}
            className={`group transition-all duration-700 ease-out ${visibleItems.has(index) ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            style={{ transitionDelay: `${index * 120}ms` }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-(--color-accent-soft)/25 bg-(--color-surface) shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_18px_55px_rgba(0,0,0,0.45)]">
              <div className="relative aspect-3/4 w-full overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#090714] via-[#090714]/90 to-transparent px-4 pb-4 pt-8 sm:px-5 sm:pb-5">
                <p className="text-xs tracking-[0.18em] text-(--color-accent-soft) uppercase">
                  {photo.tone}
                </p>
                <p
                  className="mt-1 text-lg leading-tight text-(--color-title)"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {photo.caption}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
