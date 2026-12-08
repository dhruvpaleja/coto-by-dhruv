import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

const BASE = import.meta.env.BASE_URL;
const VIDEO = "https://www.youtube.com/watch?v=MTw7oZlCQhI";

const SHORTS = [
  { id: "short1-watashi", sw: "Switch 1", title: "Drop the extra words", from: "0:41", to: "1:40", a: 41, b: 100, len: "62 s",
    line: "Why “watashi” in every sentence sounds like a robot, and how 「ラーメン食べる？」 does the job." },
  { id: "short2-aizuchi", sw: "Switch 3", title: "React while you listen", from: "2:31", to: "3:15", a: 151.6, b: 194.6, len: "46 s",
    line: "Aizuchi: へぇ〜, なるほど, たしかに and マジで, so the speaker knows you are with them." },
  { id: "short3-ikanakya", sw: "Switch 5", title: "Blend your words", from: "4:14", to: "4:58", a: 254.3, b: 298.3, len: "47 s",
    line: "勉強してる, 食べちゃダメ, 行かなきゃ, and when to say 行かなきゃいけません at work." },
];

function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-ink text-white text-[13px] sm:text-[14px] text-center py-1.5 px-3 font-medium">
      Concept by Dhruv Paleja, not Coto&rsquo;s official site
    </div>
  );
}

function Header() {
  return (
    <header className="pt-14 sm:pt-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 flex items-center justify-between">
        <img src={`${BASE}img/logo.svg`} alt="Coto Japanese Academy" className="h-[54px] sm:h-[64px] w-auto" />
        <a href="#me" className="bg-sun px-5 py-3 text-[15px] font-bold tracking-wide hover:bg-ink hover:text-white transition-colors">
          Who made this
        </a>
      </div>
    </header>
  );
}

/* The hero sentence goes from textbook Japanese to natural Japanese: 私は and へ fall out, 秋葉原 becomes アキバ.
   Both lines are Coto's own example from 0:57 of the video. */
const TOKENS = [
  { k: "wa", tb: "私は", drop: true },
  { k: "ashita", tb: "明日" },
  { k: "akiba", tb: "秋葉原", nat: "アキバ" },
  { k: "e", tb: "へ", drop: true },
  { k: "iku", tb: "行きます。" },
];

function Sentence({ natural }) {
  return (
    <p className="jp font-bold text-[42px] sm:text-[68px] lg:text-[74px] leading-[1.15] flex flex-wrap items-baseline min-h-[1.2em]" lang="ja">
      <AnimatePresence mode="popLayout" initial={false}>
        {TOKENS.filter((t) => !(natural && t.drop)).map((t) => (
          <motion.span
            layout
            key={t.k + (natural && t.nat ? "-n" : "")}
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 120, rotate: t.drop ? (t.k === "wa" ? -14 : 18) : 0, transition: { duration: 0.6, ease: [0.5, 0, 0.75, 0] } }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className={`inline-block ${t.drop && !natural ? "text-ink" : ""} ${natural && t.nat ? "bg-sun px-2" : ""}`}
          >
            {natural && t.nat ? t.nat : t.tb}
          </motion.span>
        ))}
      </AnimatePresence>
    </p>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const [natural, setNatural] = useState(false);
  const [muted, setMuted] = useState(true);
  const v = useRef(null);
  useEffect(() => {
    const id = setTimeout(() => setNatural(true), reduce ? 0 : 1700);
    return () => clearTimeout(id);
  }, [reduce]);
  return (
    <section className="mx-auto max-w-[1240px] px-5 sm:px-10 pt-12 sm:pt-20 pb-20 grid lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-16 items-center">
      <div>
        <div className="flex items-center gap-3 mb-6">
          {["Textbook", "Natural"].map((l, i) => (
            <button
              key={l}
              onClick={() => setNatural(i === 1)}
              aria-pressed={natural === (i === 1)}
              className={`border-[3px] border-ink px-4 py-2 text-[15px] font-extrabold transition-colors ${natural === (i === 1) ? "bg-ink text-white" : "bg-white hover:bg-mist"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <Sentence natural={natural} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={natural ? "n" : "t"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="mt-4 text-[20px] sm:text-[24px] font-semibold text-stone">
            {natural ? "I’m going to Akiba tomorrow." : "I will go to Akihabara tomorrow."}
          </motion.p>
        </AnimatePresence>
        <h1 className="mt-12 sm:mt-16 text-[34px] sm:text-[50px] leading-[1.08] font-extrabold tracking-[-0.01em] max-w-[18ch]">
          Kinjo&rsquo;s switches, cut into Shorts you can read on a phone.
        </h1>
        <p className="mt-6 text-[18px] sm:text-[20px] leading-[1.6] max-w-[52ch]">
          Three vertical videos from your <a className="underline underline-offset-4 decoration-sun decoration-[3px]" href={VIDEO}>Stop saying this!</a> video.
          Same footage, same voice, same subtitles. The English line is just big enough to read now.
        </p>
      </div>
      <div className="relative mx-auto w-full max-w-[360px]">
        <video ref={v} className="w-full aspect-[9/16] bg-mist outline outline-1 outline-line shadow-[0_24px_60px_-20px_rgba(35,31,32,.35)]" src={`${BASE}videos/short1-watashi.mp4`} poster={`${BASE}videos/short1-watashi.jpg`}
          autoPlay loop muted={muted} playsInline preload="metadata" />
        <button
          onClick={() => { setMuted((m) => !m); if (v.current) v.current.play(); }}
          className="absolute right-3 top-3 bg-sun px-4 py-2 text-[14px] font-bold"
        >
          {muted ? "Turn sound on" : "Mute"}
        </button>
      </div>
    </section>
  );
}

function ShortCard({ s, playing, onPlay }) {
  const v = useRef(null);
  useEffect(() => { if (!playing && v.current) v.current.pause(); }, [playing]);
  return (
    <article className="min-w-[78%] sm:min-w-0 snap-start">
      <div className="relative">
        <video ref={v} className="w-full aspect-[9/16] bg-mist" src={`${BASE}videos/${s.id}.mp4`} poster={`${BASE}videos/${s.id}.jpg`}
          playsInline preload="none" onEnded={() => onPlay(null)} />
        <button
          onClick={() => { if (playing) { v.current.pause(); onPlay(null); } else { v.current.currentTime = v.current.currentTime || 0; v.current.muted = false; v.current.play(); onPlay(s.id); } }}
          className={`absolute inset-0 flex items-end justify-start p-4 ${playing ? "bg-transparent" : "bg-ink/10 hover:bg-ink/0"} transition-colors`}
          aria-label={`${playing ? "Pause" : "Play with sound"}: ${s.title}`}
        >
          <span className="bg-sun px-4 py-2 text-[15px] font-bold">{playing ? "Pause" : "Play with sound"}</span>
        </button>
      </div>
      <p className="mt-5 text-[14px] font-bold text-stone">{s.sw}, {s.from} to {s.to} in the original, {s.len}</p>
      <h3 className="mt-1 text-[26px] font-extrabold leading-tight">{s.title}</h3>
      <p className="mt-2 text-[17px] leading-[1.55]"><span className="jp">{s.line}</span></p>
      <a className="mt-3 inline-block text-[15px] font-bold underline underline-offset-4 decoration-sun decoration-[3px]" href={`${BASE}videos/${s.id}-1080.mp4`} download>
        Download the 1080&times;1920 file
      </a>
    </article>
  );
}

function Shorts() {
  const [playing, setPlaying] = useState(null);
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-28">
        <h2 className="text-[34px] sm:text-[48px] font-extrabold leading-[1.08] max-w-[22ch]">Three Shorts, ready to post.</h2>
        <p className="mt-4 text-[18px] leading-[1.6] max-w-[60ch]">
          Every Japanese and English line is your own subtitle, read off the video word for word. Only the size and the place changed.
        </p>
        <div className="mt-12 flex sm:grid sm:grid-cols-3 gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 sm:mx-0 sm:px-0 pb-2">
          {SHORTS.map((s) => <ShortCard key={s.id} s={s} playing={playing === s.id} onPlay={setPlaying} />)}
        </div>
      </div>
    </section>
  );
}

/* Real frames at real phone width. Measured on the frames: the English line is ~21 px tall in the 1920-wide
   video (about 4 px at 390 px wide) and ~37 px tall in the 1080-wide Short (about 13 px at 390 px wide). */
function PhoneTest() {
  const [short, setShort] = useState(false);
  return (
    <section className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-start">
      <div className="max-w-[54ch]">
        <h2 className="text-[34px] sm:text-[48px] font-extrabold leading-[1.08]">The same moment, at the width of a phone.</h2>
        <p className="mt-6 text-[18px] sm:text-[20px] leading-[1.6]">
          Most learners find you on their phone. In the wide video, &ldquo;Textbooks love full sentences.&rdquo; is about 4 pixels tall there.
          In the Short it is about 13. Switch between them to see it.
        </p>
        <div className="mt-8 inline-flex border-[3px] border-ink" role="group" aria-label="Choose a version">
          <button onClick={() => setShort(false)} aria-pressed={!short} className={`px-5 py-3 font-extrabold text-[16px] ${!short ? "bg-ink text-white" : "bg-white"}`}>Your video today</button>
          <button onClick={() => setShort(true)} aria-pressed={short} className={`px-5 py-3 font-extrabold text-[16px] ${short ? "bg-ink text-white" : "bg-white"}`}>The Short</button>
        </div>
        <p className="mt-6 text-[16px] font-semibold text-stone" aria-live="polite">
          English line at this size: about {short ? "13" : "4"} px tall
        </p>
      </div>
      <div className="w-full max-w-[390px] mx-auto lg:mx-0">
        <div className="relative w-full aspect-[390/693] bg-ink overflow-hidden outline outline-1 outline-line">
          <AnimatePresence initial={false}>
            {short ? (
              <motion.img key="s" src={`${BASE}img/short-47.jpg`} alt="The Short at phone width: the English line is easy to read"
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}
                className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <motion.div key="o" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}
                className="absolute inset-0 flex items-center">
                <img src={`${BASE}img/orig-47.jpg`} alt="The original wide video on an upright phone: the English line is tiny" className="w-full" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-3 text-[13px] text-stone">Shown at 390 px wide, the width of a common phone, held upright. Frames from 0:47 of your video.</p>
      </div>
    </section>
  );
}

function Source() {
  const total = 366;
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-24">
        <h2 className="text-[30px] sm:text-[40px] font-extrabold leading-[1.1] max-w-[28ch]">Where each Short comes from in the six-minute video.</h2>
        <div className="mt-12 relative h-[64px] bg-white/10">
          {SHORTS.map((s) => (
            <div key={s.id} className="absolute top-0 bottom-0 bg-sun" style={{ left: `${(s.a / total) * 100}%`, width: `${((s.b - s.a) / total) * 100}%` }} />
          ))}
        </div>
        <div className="relative h-[64px] text-[13px] sm:text-[15px] font-bold">
          {SHORTS.map((s) => (
            <div key={s.id} className="absolute top-3" style={{ left: `${(s.a / total) * 100}%` }}>
              {s.sw}<br /><span className="font-medium text-white/70">{s.from}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[17px] leading-[1.6] text-white/80 max-w-[62ch]">
          Switches 2 and 4 are left for the next round. The same cut works for your JLPT and interview videos too.
        </p>
      </div>
    </section>
  );
}

function Me() {
  return (
    <section id="me" className="bg-sun scroll-mt-8">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-20 sm:py-28 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <h2 className="text-[42px] sm:text-[64px] leading-[1.04] font-extrabold">Hi, I&rsquo;m Dhruv.</h2>
        <div className="text-[19px] sm:text-[20px] leading-[1.6] space-y-5 max-w-[56ch] font-medium">
          <p>I&rsquo;m 20 and I live in Mumbai. I build websites, cut videos, and run SEO and ads. Our astrology app at Soul Yatri is used by 5,000 astrologers.</p>
          <p>Your teachers already make good lessons. I&rsquo;d love to help more learners find them, as Shorts, Reels and pages they can read on a phone.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2 underline underline-offset-4 font-bold">
            <a href="https://dhruvpaleja.vercel.app">My work</a>
            <a href="https://www.youtube.com/@dhruvpaleja4090">YouTube</a>
            <a href="https://x.com/dhruvpaleja_19">X</a>
            <a href="https://www.instagram.com/dhruvpaleja19/">Instagram</a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white text-stone">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 py-10 text-[14px] leading-[1.6] max-w-[90ch]">
        Unofficial concept by Dhruv Paleja. Not made by, endorsed by, or affiliated with Coto Japanese Academy or Be Unique Co., Ltd.
        The footage, subtitles and logo come from Coto&rsquo;s own YouTube video &ldquo;Stop saying this! Conversational Japanese Tips&rdquo; and are used
        here only to show the idea. Nothing on this page sells anything or collects data.
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.12 });
    let id; const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  return (
    <>
      <Strip />
      <Header />
      <Hero />
      <Shorts />
      <PhoneTest />
      <Source />
      <Me />
      <Footer />
    </>
  );
}
