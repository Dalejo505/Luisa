"use client";

import { useEffect, useRef, useState } from "react";

interface SectionProps {
  title?: string;
  children: React.ReactNode;
  variant?: "default" | "warm" | "cream";
  className?: string;
  heartDivider?: boolean;
}

export default function Section({
  title,
  children,
  variant = "default",
  className = "",
  heartDivider = false,
}: SectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const bgClass = {
    default: "bg-(--color-bg)",
    warm: "bg-(--color-bg-warm)",
    cream: "bg-(--color-cream)",
  }[variant];

  return (
    <section
      ref={ref}
      className={`${bgClass} w-full px-6 py-14 transition-all duration-1200 ease-out sm:px-7 sm:py-20 md:px-8 md:py-28 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} ${className}`}
    >
      <div className="mx-auto w-full max-w-2xl">
        {heartDivider && (
          <div
            className={`heart-divider mb-8 transition-all duration-1000 ease-out sm:mb-12 ${isVisible ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <span className="animate-soft-pulse text-lg text-(--color-rose)">
              ♥
            </span>
          </div>
        )}

        {title && (
          <h2
            className={`mb-8 text-center text-3xl text-(--color-text) transition-all duration-1200 ease-out sm:mb-12 sm:text-4xl md:text-5xl ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              transitionDelay: "300ms",
              lineHeight: 1.1,
            }}
          >
            {title}
          </h2>
        )}

        <div
          className={`space-y-6 transition-all duration-1200 ease-out ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
          style={{ transitionDelay: "500ms" }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
