import { useCallback, useEffect, useRef, useState } from "react";
import { renderSlide, slideNames, TOTAL, type Mode } from "./slides";

const W = 1280;
const H = 720;

function useScale() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const f = () => setS(Math.min(window.innerWidth / W, window.innerHeight / H));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  return s;
}

export default function App() {
  const scale = useScale();
  const [mode, setMode] = useState<Mode>("both");
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const touchX = useRef<number | null>(null);

  const go = useCallback((to: number) => {
    setIndex((cur) => {
      const n = Math.max(0, Math.min(TOTAL - 1, to));
      if (n !== cur) setDir(n > cur ? "next" : "prev");
      return n;
    });
  }, []);

  const next = useCallback(() => setIndex((c) => {
    const n = Math.min(TOTAL - 1, c + 1);
    if (n !== c) setDir("next");
    return n;
  }), []);
  const prev = useCallback(() => setIndex((c) => {
    const n = Math.max(0, c - 1);
    if (n !== c) setDir("prev");
    return n;
  }), []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        next();
      } else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(TOTAL - 1);
      else if (e.key.toLowerCase() === "f") toggleFullscreen();
      else if (e.key.toLowerCase() === "l") {
        setMode((m) => (m === "both" ? "es" : m === "es" ? "en" : "both"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go]);

  const modes: { id: Mode; label: string }[] = [
    { id: "both", label: "ES + EN" },
    { id: "es", label: "ES" },
    { id: "en", label: "EN" },
  ];

  const name = slideNames[index];
  const progress = ((index + 1) / TOTAL) * 100;

  return (
    <div
      className="flex h-screen w-screen items-center justify-center overflow-hidden bg-black"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
        touchX.current = null;
      }}
    >
      <div
        className="relative shrink-0 overflow-hidden bg-slate-950 text-white"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        {/* background */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-fuchsia-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -right-32 h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* top bar */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-12 pt-6">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            🎮 Game Design ·{" "}
            <span className="text-slate-300">
              {mode === "en" ? name.en : mode === "es" ? name.es : `${name.es} / ${name.en}`}
            </span>
          </div>
          <div className="flex rounded-full border border-white/15 bg-white/5 p-1 text-xs backdrop-blur">
            {modes.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-semibold transition ${
                  mode === m.id
                    ? "bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* slide content */}
        <div
          key={index}
          className={`thin-scroll absolute inset-x-0 bottom-[84px] top-[76px] overflow-y-auto px-16 ${
            dir === "next" ? "anim-next" : "anim-prev"
          }`}
        >
          {renderSlide(index, mode)}
        </div>

        {/* bottom nav */}
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="flex items-center justify-between px-12 pb-5">
            <button
              onClick={prev}
              disabled={index === 0}
              className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-semibold transition hover:bg-white/15 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-white/5"
            >
              ← {mode === "en" ? "Previous" : "Anterior"}
            </button>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                {slideNames.map((n, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    title={`${i + 1}. ${n.es} / ${n.en}`}
                    className={`h-2.5 cursor-pointer rounded-full transition-all ${
                      i === index ? "w-7 bg-cyan-300" : "w-2.5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>
              <span className="w-14 text-center text-sm tabular-nums text-slate-400">
                {index + 1} / {TOTAL}
              </span>
              <button
                onClick={toggleFullscreen}
                title="Pantalla completa (F)"
                className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm transition hover:bg-white/15"
              >
                ⛶
              </button>
            </div>

            <button
              onClick={next}
              disabled={index === TOTAL - 1}
              className="cursor-pointer rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-2 text-sm font-bold text-slate-950 transition hover:brightness-110 disabled:cursor-default disabled:opacity-30"
            >
              {mode === "en" ? "Next" : "Siguiente"} →
            </button>
          </div>
          <div className="h-1 bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
