import AutoMusic from "@/components/AutoMusic";
import MiniGame from "@/components/MiniGame";
import PhotoGallery from "@/components/PhotoGallery";
import Section from "@/components/Section";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[radial-gradient(circle_at_20%_20%,#2d1f54_0%,#120f2a_45%,#090714_100%)]">
      <AutoMusic />

      <section className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-10 px-6 py-16 sm:px-8 md:grid-cols-2">
        <div className="order-2 space-y-5 md:order-1">
          <p className="animate-fade-in text-xs tracking-[0.28em] text-(--color-accent-soft) uppercase">
            Para ti, Luisa
          </p>
          <h1
            className="animate-fade-in-up text-4xl leading-[1.05] font-semibold text-(--color-title) sm:text-6xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Hoy solo quiero
            <br />
            abrirte el corazon
          </h1>
          <p className="animate-fade-in-up delay-200 max-w-xl text-base leading-8 text-(--color-text-light) sm:text-lg">
            Yo hice esto pensando en ti, en todo lo bonito que me haces sentir y
            en lo mucho que te admiro. No hay enredos aqui, solo amor de verdad.
          </p>
          <div className="animate-fade-in delay-600 h-px w-28 bg-linear-to-r from-transparent via-(--color-accent) to-transparent" />
        </div>

        <div className="order-1 md:order-2">
          <article className="animate-fade-in rounded-2xl border border-(--color-accent-soft)/35 bg-(--color-surface) p-6 shadow-[0_14px_40px_rgba(0,0,0,0.35)] sm:p-7">
            <p className="text-sm leading-7 text-(--color-text-light)">
              &quot;Lo tuyo conmigo ha sido hermoso: tu forma de mirar, de cuidar y
              de estar. Eso no se me olvida.&quot;
            </p>
            <p className="mt-5 text-xs tracking-[0.2em] text-(--color-accent-soft) uppercase">
              - Con todo mi amor
            </p>
          </article>
        </div>
      </section>

      <Section title="Tres cosas que quiero que sepas" variant="default" heartDivider>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: "◆",
              title: "Lo que siento",
              text: "Yo te quiero bonito, con fuerza y con el corazon en la mano.",
            },
            {
              icon: "◉",
              title: "Lo que agradezco",
              text: "Yo agradezco cada risa, cada abrazo y cada momento contigo.",
            },
            {
              icon: "✦",
              title: "Lo que respeto",
              text: "Yo respeto tus tiempos, tu espacio y todo lo que eres.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-(--color-accent-soft)/25 bg-(--color-surface) p-5 text-center"
            >
              <p className="text-xl text-(--color-accent)">{item.icon}</p>
              <h3 className="mt-2 text-xl text-(--color-title)">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-(--color-text-light)">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Lo que admiro de ti" variant="warm" heartDivider>
        <div className="space-y-8">
          {[
            {
              emoji: "⬢",
              quality: "Tu fuerza tranquila",
              detail:
                "Yo admiro como enfrentas dias dificiles sin dejar de ser tu.",
            },
            {
              emoji: "◈",
              quality: "Tu presencia",
              detail:
                "Yo admiro la energia linda que tienes, se siente apenas llegas.",
            },
            {
              emoji: "✧",
              quality: "Tu forma de amar",
              detail:
                "Yo admiro como cuidas, escuchas y haces sentir en casa a los tuyos.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-(--color-accent-soft)/25 bg-(--color-surface) px-6 py-6 text-center shadow-[0_10px_35px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_14px_45px_rgba(0,0,0,0.35)] sm:py-8"
            >
              <span className="mb-3 block text-xl text-(--color-accent) sm:text-2xl">
                {item.emoji}
              </span>
              <h3
                className="mb-3 text-xl text-(--color-title) sm:text-2xl"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {item.quality}
              </h3>
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-(--color-text-light) sm:text-base">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Escenas nuestras" variant="default" heartDivider>
        <p className="mb-8 text-center text-base leading-relaxed text-(--color-text-light) sm:mb-12 sm:text-lg">
          Estas fotos son pedacitos de nosotros. Cada una me recuerda lo bien
          que se siente compartir la vida contigo.
        </p>
        <PhotoGallery />
      </Section>

      <Section title="Un detalle hecho con amor" variant="warm" heartDivider>
        <MiniGame />
      </Section>

      <Section variant="default" heartDivider>
        <div className="space-y-6 py-4 text-center sm:py-8">
          <p
            className="text-3xl font-light text-(--color-title) sm:text-4xl md:text-5xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Yo no espero nada a cambio.
          </p>

          <p className="mx-auto max-w-md text-base leading-relaxed text-(--color-text-light) sm:text-lg">
            Yo te dejo este detalle con mucho amor, sin presion y sin pedirte
            nada. Solo queria que supieras lo especial que eres para mi.
          </p>
        </div>
      </Section>
    </main>
  );
}
