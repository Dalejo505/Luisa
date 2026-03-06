"use client";

interface Heart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

const hearts: Heart[] = [
  { id: 1, left: 8, size: 12, duration: 20, delay: 1 },
  { id: 2, left: 15, size: 16, duration: 24, delay: 8 },
  { id: 3, left: 22, size: 10, duration: 18, delay: 3 },
  { id: 4, left: 31, size: 14, duration: 22, delay: 11 },
  { id: 5, left: 40, size: 18, duration: 26, delay: 5 },
  { id: 6, left: 48, size: 11, duration: 19, delay: 13 },
  { id: 7, left: 57, size: 15, duration: 23, delay: 7 },
  { id: 8, left: 65, size: 13, duration: 21, delay: 2 },
  { id: 9, left: 73, size: 17, duration: 25, delay: 15 },
  { id: 10, left: 81, size: 10, duration: 18, delay: 4 },
  { id: 11, left: 89, size: 14, duration: 22, delay: 9 },
  { id: 12, left: 95, size: 12, duration: 20, delay: 6 },
];

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute text-(--color-rose)"
          style={{
            left: `${heart.left}%`,
            bottom: "-20px",
            fontSize: `${heart.size}px`,
            opacity: 0,
            animation: `floatUp ${heart.duration}s ease-in ${heart.delay}s infinite`,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
