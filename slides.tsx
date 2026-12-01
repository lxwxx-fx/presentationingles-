import type { ReactNode } from "react";
import {
  components,
  errors,
  glossary,
  principles,
  process,
  together,
  why,
  type L,
} from "./data";

export type Mode = "both" | "es" | "en";

/** Renders a bilingual text according to the current language mode. */
export function Bi({
  v,
  mode,
  es,
  en,
  solo,
}: {
  v: L;
  mode: Mode;
  es: string;
  en: string;
  solo: string;
}) {
  if (mode === "es") return <span className={`block ${solo}`}>{v.es}</span>;
  if (mode === "en") return <span className={`block ${solo}`}>{v.en}</span>;
  return (
    <>
      <span className={`block ${es}`}>{v.es}</span>
      <span className={`block ${en}`}>{v.en}</span>
    </>
  );
}

const GradText = ({ children }: { children: ReactNode }) => (
  <span className="bg-gradient-to-r from-fuchsia-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
    {children}
  </span>
);

function SlideTitle({ v, mode, size = "text-5xl" }: { v: L; mode: Mode; size?: string }) {
  return (
    <h2 className="anim-rise font-extrabold tracking-tight">
      <Bi
        v={v}
        mode={mode}
        es={`${size} leading-tight`}
        en="mt-1.5 text-xl font-medium italic text-slate-400"
        solo={`${size} leading-tight`}
      />
    </h2>
  );
}

function Eyebrow({ label, mode }: { label: L; mode: Mode }) {
  return (
    <div className="anim-rise mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
      {mode === "en" ? label.en : label.es}
    </div>
  );
}

function BoxLabel({ label, mode, color }: { label: L; mode: Mode; color: string }) {
  return (
    <div className={`mb-1.5 text-xs font-bold uppercase tracking-[0.2em] ${color}`}>
      {mode === "es" ? label.es : mode === "en" ? label.en : `${label.es} / ${label.en}`}
    </div>
  );
}

/* ---------------------------- 1. Title ---------------------------- */
function TitleSlide({ mode }: { mode: Mode }) {
  const t: L = {
    es: "Componentes del diseño de videojuegos",
    en: "Components of Video Game Design",
  };
  const floating = [
    { e: "🎮", c: "left-[8%] top-[18%]", d: "0s", s: "text-7xl" },
    { e: "👾", c: "right-[10%] top-[16%]", d: "0.8s", s: "text-6xl" },
    { e: "🕹️", c: "left-[14%] bottom-[18%]", d: "1.6s", s: "text-6xl" },
    { e: "🏆", c: "right-[14%] bottom-[20%]", d: "2.4s", s: "text-7xl" },
  ];
  return (
    <div className="relative flex min-h-full flex-col items-center justify-center text-center">
      {floating.map((f) => (
        <div
          key={f.e}
          className={`anim-float absolute ${f.c} ${f.s} opacity-80`}
          style={{ animationDelay: f.d }}
        >
          {f.e}
        </div>
      ))}
      <div className="anim-rise mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">
        <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
        Game Design 101
      </div>
      <h1
        className="anim-rise max-w-[980px] font-extrabold leading-[1.05] tracking-tight"
        style={{ animationDelay: "0.1s" }}
      >
        {mode === "both" ? (
          <>
            <span className="block text-6xl">
              <GradText>{t.es}</GradText>
            </span>
            <span className="mt-4 block text-3xl font-medium italic text-slate-400">
              {t.en}
            </span>
          </>
        ) : (
          <span className="block text-6xl">
            <GradText>{mode === "es" ? t.es : t.en}</GradText>
          </span>
        )}
      </h1>
      <p
        className="anim-rise mt-8 text-lg text-slate-400"
        style={{ animationDelay: "0.25s" }}
      >
        {mode !== "en" && "Presentación bilingüe · Español → Inglés"}
        {mode === "both" && <br />}
        {mode !== "es" && "Bilingual presentation · Spanish → English"}
      </p>
      <p
        className="anim-rise mt-6 max-w-[720px] rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm leading-relaxed text-slate-300"
        style={{ animationDelay: "0.35s" }}
      >
        {mode === "en"
          ? "Navigate with the ← → keys or the buttons below · Press L to change language · F for fullscreen"
          : "Navega con las teclas ← → o con los botones de abajo · Pulsa L para cambiar el idioma · F para pantalla completa"}
      </p>
    </div>
  );
}

/* ---------------------------- 2. Intro ---------------------------- */
function IntroSlide({ mode }: { mode: Mode }) {
  const title: L = {
    es: "¿Qué es el diseño de videojuegos?",
    en: "What is video game design?",
  };
  const def: L = {
    es: "Es el proceso de crear las ideas, las reglas y las experiencias que hacen que un juego sea divertido, desafiante y memorable. No es solo programar: es decidir qué siente el jugador en cada momento y por qué quiere seguir jugando.",
    en: "It is the process of creating the ideas, rules and experiences that make a game fun, challenging and memorable. It is not just programming: it is deciding what the player feels at every moment and why they want to keep playing.",
  };
  const whyTitle: L = { es: "Por qué importa", en: "Why it matters" };
  const procTitle: L = { es: "Proceso de diseño", en: "Design process" };
  return (
    <div className="flex min-h-full flex-col justify-center">
      <Eyebrow label={{ es: "Introducción", en: "Introduction" }} mode={mode} />
      <SlideTitle v={title} mode={mode} size="text-4xl" />

      <div
        className="anim-rise mt-5 max-w-[1120px] rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4"
        style={{ animationDelay: "0.15s" }}
      >
        <Bi
          v={def}
          mode={mode}
          es="text-lg leading-relaxed text-slate-100"
          en="mt-2.5 border-t border-white/10 pt-2.5 text-sm italic leading-relaxed text-cyan-200/80"
          solo="text-lg leading-relaxed text-slate-100"
        />
      </div>

      <div className="anim-rise mt-5" style={{ animationDelay: "0.22s" }}>
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
          {mode === "es" ? whyTitle.es : mode === "en" ? whyTitle.en : `${whyTitle.es} · ${whyTitle.en}`}
        </div>
        <ul className="grid max-w-[1120px] grid-cols-3 gap-4">
          {why.map((w, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm leading-snug">
              <span className="text-base text-cyan-300">✦</span>
              <span className="min-w-0">
                <Bi v={w} mode={mode} es="font-semibold text-slate-100" en="text-xs italic text-slate-400" solo="font-semibold text-slate-100" />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="anim-rise mt-5" style={{ animationDelay: "0.3s" }}>
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
          {mode === "es" ? procTitle.es : mode === "en" ? procTitle.en : `${procTitle.es} · ${procTitle.en}`}
        </div>
        <div className="flex max-w-[1120px] items-stretch gap-3">
          {process.map((p, i) => (
            <div key={i} className="flex flex-1 items-center gap-3">
              <div className="flex flex-1 flex-col items-center rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-center">
                <div className="text-2xl">{p.icon}</div>
                <div className="mt-1.5">
                  <Bi
                    v={p.title}
                    mode={mode}
                    es="text-base font-bold"
                    en="text-sm italic text-cyan-300"
                    solo="text-base font-bold"
                  />
                </div>
                <div className="mt-0.5">
                  <Bi
                    v={p.note}
                    mode={mode}
                    es="text-xs text-slate-400"
                    en="text-xs text-slate-500"
                    solo="text-xs text-slate-400"
                  />
                </div>
              </div>
              {i < process.length - 1 && <span className="text-2xl text-white/30">→</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- 3. Overview ---------------------------- */
function OverviewSlide({ mode }: { mode: Mode }) {
  const title: L = { es: "Los 8 componentes en un vistazo", en: "The 8 components at a glance" };
  const note: L = {
    es: "Cada una de las siguientes diapositivas desarrolla uno de ellos en detalle.",
    en: "Each of the following slides breaks one of them down in detail.",
  };
  return (
    <div className="flex min-h-full flex-col justify-center">
      <SlideTitle v={title} mode={mode} size="text-4xl" />
      <div className="mt-5 grid grid-cols-4 gap-4">
        {components.map((c, i) => (
          <div
            key={c.id}
            className="anim-rise relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-4"
            style={{ animationDelay: `${0.1 + i * 0.06}s` }}
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${c.gradient}`} />
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.gradient} text-xl`}
              >
                {c.icon}
              </div>
              <span className="text-xs font-bold text-white/30">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-3">
              <Bi v={c.title} mode={mode} es="text-base font-bold leading-tight" en={`text-sm italic ${c.accent}`} solo="text-base font-bold leading-tight" />
            </div>
            <div className="mt-1.5 text-[11px] leading-snug">
              <Bi
                v={keywordsFor(c.id)}
                mode={mode}
                es="tracking-wide text-slate-400"
                en="italic tracking-wide text-slate-500"
                solo="tracking-wide text-slate-400"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="anim-rise mt-5 max-w-[1000px]" style={{ animationDelay: "0.7s" }}>
        <Bi v={note} mode={mode} es="text-base text-slate-400" en="text-sm italic text-slate-500" solo="text-base text-slate-400" />
      </div>
    </div>
  );
}

function keywordsFor(id: string): L {
  const k: Record<string, L> = {
    mechanics: { es: "Reglas · Acciones · Bucle de juego", en: "Rules · Actions · Game loop" },
    narrative: { es: "Historia · Personajes · Mundo", en: "Story · Characters · World" },
    aesthetics: { es: "Arte · Color · Atmósfera", en: "Art · Color · Atmosphere" },
    sound: { es: "Música · Efectos · Inmersión", en: "Music · Effects · Immersion" },
    level: { es: "Espacio · Ritmo · Progresión", en: "Space · Pacing · Progression" },
    ux: { es: "Información · Control · Accesibilidad", en: "Information · Control · Accessibility" },
    tech: { es: "Motor · Código · Herramientas", en: "Engine · Code · Tools" },
    balance: { es: "Dificultad · Recompensa · Flow", en: "Difficulty · Reward · Flow" },
  };
  return k[id];
}

/* ------------------------ 4-11. Component slides ------------------------ */
function ComponentSlide({ index, mode }: { index: number; mode: Mode }) {
  const c = components[index];
  const exLabel: L = { es: "Ejemplo", en: "Example" };
  const errLabel: L = { es: "Errores comunes", en: "Common mistakes" };
  const keyLabel: L = { es: "Palabras clave", en: "Key words" };

  return (
    <div className="relative flex min-h-full items-start gap-10">
      <div
        className={`pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] -translate-y-1/2 rounded-full blur-3xl ${c.glow}`}
      />

      {/* left column */}
      <div className="relative w-[46%]">
        <div className="anim-rise flex items-center gap-4">
          <div
            className={`anim-float flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${c.gradient} text-3xl shadow-2xl`}
          >
            {c.icon}
          </div>
          <div className="min-w-0">
            <div className={`text-xs font-bold uppercase tracking-[0.25em] ${c.accent}`}>
              {mode === "en" ? "Component" : "Componente"} {index + 1} / {components.length}
            </div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
              🔑 {mode === "en" ? keyLabel.en : keyLabel.es}
            </div>
            <div className="mt-0.5">
              <Bi
                v={keywordsFor(c.id)}
                mode={mode}
                es="text-xs tracking-wide text-slate-500"
                en="text-xs italic tracking-wide text-slate-600"
                solo="text-xs tracking-wide text-slate-500"
              />
            </div>
          </div>
        </div>

        <h2 className="anim-rise mt-5 font-extrabold tracking-tight" style={{ animationDelay: "0.08s" }}>
          <Bi
            v={c.title}
            mode={mode}
            es="text-4xl leading-tight"
            en={`mt-1 text-xl font-semibold italic ${c.accent}`}
            solo="text-4xl leading-tight"
          />
        </h2>

        <div className="anim-rise mt-4" style={{ animationDelay: "0.16s" }}>
          <Bi
            v={c.definition}
            mode={mode}
            es="text-base leading-snug text-slate-100"
            en="mt-1.5 text-sm italic leading-snug text-slate-400"
            solo="text-base leading-snug text-slate-100"
          />
        </div>

        <div
          className="anim-rise mt-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3.5"
          style={{ animationDelay: "0.24s" }}
        >
          <div className={`mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] ${c.accent}`}>
            {mode === "en" ? "Analysis" : mode === "es" ? "Análisis" : "Análisis / Analysis"}
          </div>
          <Bi
            v={c.long}
            mode={mode}
            es="text-sm leading-relaxed text-slate-300"
            en="mt-1.5 text-xs italic leading-relaxed text-slate-500"
            solo="text-sm leading-relaxed text-slate-300"
          />
        </div>
      </div>

      {/* right column */}
      <div className="relative flex-1 space-y-4">
        {c.points.map((p, i) => (
          <div
            key={i}
            className="anim-rise flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3.5"
            style={{ animationDelay: `${0.3 + i * 0.1}s` }}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${c.gradient} text-xl`}
            >
              {p.icon}
            </div>
            <div className="min-w-0">
              <Bi
                v={p.text}
                mode={mode}
                es="text-base font-semibold leading-snug"
                en={`mt-0.5 text-sm italic ${c.accent}`}
                solo="text-base font-semibold leading-snug"
              />
            </div>
          </div>
        ))}

        <div
          className="anim-rise rounded-2xl border border-rose-400/25 bg-rose-500/[0.07] px-5 py-3"
          style={{ animationDelay: "0.6s" }}
        >
          <BoxLabel label={errLabel} mode={mode} color="text-rose-300" />
          <ul className="space-y-1">
            {c.mistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-2 text-sm leading-snug">
                <span className="text-rose-300">✕</span>
                <Bi v={m} mode={mode} es="text-slate-200" en="text-xs italic text-slate-400" solo="text-slate-200" />
              </li>
            ))}
          </ul>
        </div>

        <div
          className="anim-rise rounded-2xl border border-dashed border-white/25 px-5 py-3"
          style={{ animationDelay: "0.7s" }}
        >
          <BoxLabel label={exLabel} mode={mode} color={c.accent} />
          <div className="text-base font-bold text-white">{c.example.game}</div>
          <div className="mt-0.5">
            <Bi v={c.example.note} mode={mode} es="text-sm text-slate-300" en="text-xs italic text-slate-500" solo="text-sm text-slate-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------ 12. How they work together ------------------------ */
function TogetherSlide({ mode }: { mode: Mode }) {
  const title: L = { es: "Cómo trabajan juntos", en: "How they work together" };
  const intro: L = {
    es: "Ningún componente funciona aislado: el diseño consiste en combinarlos para que se refuercen. Si uno falla, el jugador lo siente aunque no sepa explicarlo.",
    en: "No component works alone: design is about combining them so they reinforce each other. If one fails, the player feels it even if they cannot explain why.",
  };
  const errTitle: L = { es: "Errores frecuentes en equipos", en: "Frequent team mistakes" };
  return (
    <div className="flex min-h-full flex-col justify-center">
      <SlideTitle v={title} mode={mode} size="text-4xl" />
      <div className="anim-rise mt-4 max-w-[1120px]" style={{ animationDelay: "0.1s" }}>
        <Bi
          v={intro}
          mode={mode}
          es="text-base leading-relaxed text-slate-300"
          en="text-sm italic leading-relaxed text-cyan-200/70"
          solo="text-base leading-relaxed text-slate-300"
        />
      </div>

      <div className="mt-5 grid grid-cols-4 gap-4">
        {together.map((t, i) => (
          <div
            key={i}
            className="anim-rise rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4"
            style={{ animationDelay: `${0.2 + i * 0.08}s` }}
          >
            <div className="text-2xl">🧩</div>
            <div className="mt-2">
              <Bi v={t.pair} mode={mode} es="text-base font-bold leading-tight" en="text-sm font-semibold italic text-cyan-300" solo="text-base font-bold leading-tight" />
            </div>
            <div className="mt-1.5">
              <Bi v={t.desc} mode={mode} es="text-sm leading-snug text-slate-300" en="text-xs italic leading-snug text-slate-500" solo="text-sm leading-snug text-slate-300" />
            </div>
          </div>
        ))}
      </div>

      <div
        className="anim-rise mt-5 rounded-2xl border border-rose-400/25 bg-rose-500/[0.07] px-6 py-3.5"
        style={{ animationDelay: "0.6s" }}
      >
        <BoxLabel label={errTitle} mode={mode} color="text-rose-300" />
        <ul className="grid grid-cols-3 gap-6">
          {errors.map((e, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-snug">
              <span className="text-rose-300">✕</span>
              <Bi v={e} mode={mode} es="text-slate-200" en="text-xs italic text-slate-400" solo="text-slate-200" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------- 13. Summary ---------------------------- */
function SummarySlide({ mode }: { mode: Mode }) {
  const title: L = { es: "Resumen: todo trabaja en conjunto", en: "Summary: everything works together" };
  const closing: L = {
    es: "Un buen juego equilibra todos estos componentes, y se nota en cada minuto de juego.",
    en: "A great game balances all of these components, and it shows in every minute of play.",
  };
  const prTitle: L = { es: "Principios clave", en: "Key principles" };
  return (
    <div className="flex min-h-full flex-col justify-center">
      <SlideTitle v={title} mode={mode} size="text-4xl" />
      <div className="mt-5 grid grid-cols-4 gap-3.5">
        {components.map((c, i) => (
          <div
            key={c.id}
            className="anim-rise relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] p-3"
            style={{ animationDelay: `${0.1 + i * 0.05}s` }}
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${c.gradient}`} />
            <div className="text-2xl">{c.icon}</div>
            <div className="mt-1.5">
              <Bi v={c.title} mode={mode} es="text-base font-bold leading-tight" en={`text-sm italic ${c.accent}`} solo="text-base font-bold leading-tight" />
            </div>
          </div>
        ))}
      </div>

      <div className="anim-rise mt-5" style={{ animationDelay: "0.55s" }}>
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
          {mode === "es" ? prTitle.es : mode === "en" ? prTitle.en : `${prTitle.es} · ${prTitle.en}`}
        </div>
        <ul className="grid grid-cols-4 gap-3.5">
          {principles.map((p, i) => (
            <li
              key={i}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm leading-snug"
            >
              <span className="mr-1.5 text-cyan-300">✓</span>
              <Bi v={p} mode={mode} es="font-semibold text-slate-100" en="text-xs italic text-slate-400" solo="font-semibold text-slate-100" />
            </li>
          ))}
        </ul>
      </div>

      <div
        className="anim-rise mt-5 rounded-2xl bg-gradient-to-r from-fuchsia-500/20 to-cyan-400/20 px-6 py-3 text-center ring-1 ring-white/15"
        style={{ animationDelay: "0.7s" }}
      >
        <Bi
          v={closing}
          mode={mode}
          es="text-base font-semibold"
          en="mt-1 text-sm italic text-slate-300"
          solo="text-base font-semibold"
        />
      </div>
    </div>
  );
}

/* ---------------------------- 14. Glossary ---------------------------- */
function GlossarySlide({ mode }: { mode: Mode }) {
  const title: L = { es: "Vocabulario clave", en: "Key vocabulary" };
  const hint: L = {
    es: "Términos que todo diseñador debe dominar en los dos idiomas.",
    en: "Terms every designer should master in both languages.",
  };
  return (
    <div className="flex min-h-full flex-col justify-center">
      <SlideTitle v={title} mode={mode} size="text-4xl" />
      <div className="anim-rise mt-1 max-w-[900px]" style={{ animationDelay: "0.08s" }}>
        <Bi v={hint} mode={mode} es="text-base text-slate-400" en="text-sm italic text-slate-500" solo="text-base text-slate-400" />
      </div>
      <div className="mt-5 grid grid-cols-4 gap-3">
        {glossary.map((g, i) => (
          <div
            key={g.en}
            className="anim-rise flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2.5"
            style={{ animationDelay: `${0.1 + i * 0.035}s` }}
          >
            <span className="text-2xl">{g.icon}</span>
            <div className="min-w-0 flex-1">
              {mode !== "en" && <div className="truncate text-base font-bold leading-tight">{g.es}</div>}
              {mode !== "es" && (
                <div
                  className={
                    mode === "both"
                      ? "truncate text-sm font-semibold italic text-cyan-300"
                      : "truncate text-base font-bold leading-tight"
                  }
                >
                  {g.en}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="anim-rise mt-6 text-center text-2xl font-bold" style={{ animationDelay: "0.7s" }}>
        <GradText>
          {mode === "en" ? "Thank you! 🎉" : mode === "es" ? "¡Gracias! 🎉" : "¡Gracias! · Thank you! 🎉"}
        </GradText>
      </p>
    </div>
  );
}

export const slideNames: L[] = [
  { es: "Portada", en: "Title" },
  { es: "Introducción", en: "Introduction" },
  { es: "Vistazo general", en: "At a glance" },
  ...components.map((c) => c.title),
  { es: "Cómo trabajan juntos", en: "Working together" },
  { es: "Resumen", en: "Summary" },
  { es: "Vocabulario", en: "Vocabulary" },
];

export const TOTAL = slideNames.length;

export function renderSlide(i: number, mode: Mode) {
  if (i === 0) return <TitleSlide mode={mode} />;
  if (i === 1) return <IntroSlide mode={mode} />;
  if (i === 2) return <OverviewSlide mode={mode} />;
  if (i >= 3 && i < 3 + components.length) return <ComponentSlide index={i - 3} mode={mode} />;
  if (i === 3 + components.length) return <TogetherSlide mode={mode} />;
  if (i === 4 + components.length) return <SummarySlide mode={mode} />;
  return <GlossarySlide mode={mode} />;
}
