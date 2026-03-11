"use client";

import { motion, Variants, useScroll, useTransform } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Menu, Wheat, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";

// ─── Animation Variants ─────────────────────────────────────────────────────
const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: "easeOut" } },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

// ─── Products Data ───────────────────────────────────────────────────────────
const products = [
  {
    name: "Kovászos Parasztkenyér",
    desc: "72 órás érlelés, ropogós héj, lágy bél. Búzakorpa és rozsliszt keveréke.",
    price: "1 290 Ft",
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Vajas Kifli",
    desc: "Valódi vajjal rétegezett, aranybarna, a reggeli nélkülözhetetlen kísérője.",
    price: "390 Ft",
    tag: "Reggeli kedvenc",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Meggyes Rétes",
    desc: "Házi rétestészta, friss meggyel, vaníliás porcukorral szórva.",
    price: "780 Ft",
    tag: "Napi friss",
    img: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Diós Kalács",
    desc: "Puha, fonott kalács dióval és mézzel töltve, nagymama receptje alapján.",
    price: "2 490 Ft",
    tag: "Vasárnapi",
    img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Magvas Teljes Kiőrlésű",
    desc: "Lenmag, napraforgó és tökmag keveréke, 100% teljes kiőrlésű liszten.",
    price: "1 490 Ft",
    tag: "Egészséges",
    img: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Csokoládés Croissant",
    desc: "Belga étcsokoládé szívvel töltött, kakaóporral szórt omlós vajas croissant.",
    price: "650 Ft",
    tag: "Délutáni",
    img: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&q=80&w=800",
  },
];

// ─── Testimonials ────────────────────────────────────────────────────────────
const testimonials = [
  { name: "Kovács Eszter", text: "Régen nem ettem ilyen igazi parasztkenyeret. Az illata már az utcáról becsalogat!", stars: 5 },
  { name: "Nagy Péter", text: "Minden reggel itt kezdem a napom. A vajas kifli egyszerűen páratlan.", stars: 5 },
  { name: "Balogh Mária", text: "A diós kalács pontosan olyan, mint amilyet a nagymamám sütött. Fantasztikus!", stars: 5 },
];

// ─── Morning Timeline ────────────────────────────────────────────────────────
const morningSteps = [
  { time: "04:00", label: "Kemence begyújtva", sub: "A tűz reggel 4-kor ébred" },
  { time: "05:30", label: "Első kovász elkészül", sub: "72 óra érlelés lezárva" },
  { time: "06:45", label: "Kenyerek a kemencébe", sub: "Illattal telik meg az utca" },
  { time: "07:00", label: "Nyitás", sub: "Frissen várjuk vendégeinket" },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  // Parallax for hero image
  const yBg = useTransform(scrollYProgress, [0, 0.4], ["0%", "30%"]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-cream-50 text-brown-800 flour-texture font-sans selection:bg-wheat-400 selection:text-brown-900">

      {/* ── NAVIGATION ─────────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled ? "sticky-nav py-3 shadow-sm" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-wheat-500 flex items-center justify-center">
              <Wheat className="w-4 h-4 text-cream-50" />
            </div>
            <span className="font-serif text-xl font-semibold text-brown-800 tracking-wide">
              Arany Búzakalász<span className="text-wheat-500">.</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 items-center">
            {["Rólunk", "Reggeli", "Termékeink", "Galéria"].map((item, i) => (
              <a key={i} href="#" className="text-xs uppercase tracking-[0.18em] text-brown-600 hover:text-wheat-500 transition-colors duration-300 font-medium">
                {item}
              </a>
            ))}
          </div>

          {/* CTA */}
          <button className="hidden md:flex items-center gap-2 bg-brown-800 hover:bg-brown-700 text-cream-50 px-5 py-2.5 rounded-full text-xs uppercase tracking-widest transition-all duration-300 group">
            Rendelés
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-brown-700 hover:text-wheat-500 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-cream-50 border-t border-cream-200 px-6 py-6 flex flex-col gap-5"
          >
            {["Rólunk", "Reggeli", "Termékeink", "Galéria"].map((item, i) => (
              <a key={i} href="#" className="text-sm uppercase tracking-widest text-brown-700 hover:text-wheat-500 transition-colors font-medium">
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </motion.nav>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* Parallax image — right side bleeds in */}
        <motion.div
          style={{ y: yBg }}
          className="absolute right-0 top-0 w-full md:w-[55%] h-full z-0"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1800')] bg-cover bg-center" />
          {/* Gradient fade into left */}
          <div className="absolute inset-0 bg-gradient-to-r from-cream-50 via-cream-50/80 to-transparent" />
          {/* Warm tint */}
          <div className="absolute inset-0 bg-wheat-500/5 mix-blend-multiply" />
        </motion.div>

        {/* Left content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-20 flex flex-col">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-2xl">

            {/* Eyebrow badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-3 tag-pill rounded-full px-4 py-1.5 mb-10 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-wheat-500 block animate-pulse"></span>
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold">Kézműves pékség · 1968 óta</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-serif text-6xl md:text-7xl lg:text-[88px] text-brown-900 leading-[1.02] mb-8 font-medium"
            >
              A frissesség<br />
              <em className="text-stroke-brown not-italic">illata</em>{" "}
              <span className="text-wheat-500">reggel.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-brown-600 text-lg md:text-xl font-light max-w-lg mb-12 leading-relaxed">
              Hajnali négy óra óta süt a kemence. Minden kenyerünk, minden kiflink és minden kalácsunk aznap reggel készül el — hagyományos receptek szerint, kézzel formálva.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <button className="bg-brown-800 hover:bg-brown-700 text-cream-50 px-8 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300 font-medium hover:shadow-xl hover:-translate-y-0.5">
                Termékeink
              </button>
              <button className="border border-brown-300 hover:border-wheat-500 text-brown-700 hover:text-wheat-600 px-8 py-4 rounded-full text-sm uppercase tracking-widest transition-all duration-300">
                Rólunk
              </button>
            </motion.div>
          </motion.div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
            className="hidden lg:flex absolute right-[10%] bottom-[15%] flex-col items-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="w-28 h-28 relative"
            >
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <path id="circle" d="M 60,60 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
                <text className="text-[11px]" fill="#7A4A2E" fontFamily="DM Sans" fontSize="11" letterSpacing="3">
                  <textPath href="#circle">FRISSEN SÜTVE • MINDEN NAP • </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Wheat className="w-7 h-7 text-wheat-500" />
              </div>
            </motion.div>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="hidden md:flex items-center gap-4 mt-16"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-[1px] h-14 bg-gradient-to-b from-wheat-500 to-transparent"
            />
            <span className="text-brown-400 text-xs tracking-[0.25em] uppercase">Görgess tovább</span>
          </motion.div>
        </div>
      </section>

      {/* ── MORNING TIMELINE ─────────────────────────────────────────────────── */}
      <section className="bg-brown-800 py-12 overflow-hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-0"
        >
          {morningSteps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`flex flex-col py-8 px-6 relative ${i < 3 ? "border-r border-brown-700" : ""}`}
            >
              <div className="text-wheat-400 font-serif text-3xl font-medium mb-1">{step.time}</div>
              <div className="text-cream-100 font-medium text-sm mb-1">{step.label}</div>
              <div className="text-brown-400 text-xs font-light">{step.sub}</div>
              {/* Accent dot */}
              <div className="absolute top-8 right-0 translate-x-1/2 hidden md:block w-2.5 h-2.5 rounded-full bg-wheat-500 border-2 border-brown-800 z-10"></div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── ABOUT / CRAFT ────────────────────────────────────────────────────── */}
      <section className="py-32 md:py-48 px-6 bg-cream-50 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 lg:gap-32 items-center">

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[45%] relative flex-shrink-0"
          >
            {/* Main photo */}
            <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center transition-transform duration-1000 hover:scale-105" />
            </div>
            {/* Smaller accent photo */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 w-44 h-44 rounded-[1.5rem] overflow-hidden border-4 border-cream-50 shadow-2xl"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center" />
            </motion.div>
            {/* Years badge */}
            <div className="absolute -top-6 -left-6 warm-glass rounded-2xl px-5 py-4 shadow-xl">
              <div className="font-serif text-4xl font-semibold text-wheat-500">56</div>
              <div className="text-brown-700 text-xs tracking-widest uppercase font-medium">éve sütünk</div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="w-full lg:w-[55%]"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <span className="h-[1px] w-10 bg-wheat-500 block"></span>
              <span className="text-wheat-600 text-xs uppercase tracking-[0.25em] font-semibold">A mi történetünk</span>
            </motion.div>

            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl lg:text-6xl text-brown-900 mb-8 leading-[1.1] font-medium">
              Nagyanyámtól<br />tanultam<span className="text-wheat-500 italic"> sütni.</span>
            </motion.h2>

            <motion.p variants={fadeUp} className="text-brown-600 font-light leading-relaxed mb-6 text-lg">
              1968-ban Arany Borbála nyitotta meg kis pékségét a Fő utcán. Azóta ugyanazok a receptek, ugyanaz a kovász, ugyanaz a szeretet — csak a kemence lett újabb.
            </motion.p>
            <motion.p variants={fadeUp} className="text-brown-500 font-light leading-relaxed mb-12">
              Ma már harmadik generáció viszi tovább a hagyományokat. Egyetlen tartósítószer, egyetlen mesterséges aroma sem kerül a süteményeinkbe. Csak liszt, víz, só — és idő.
            </motion.p>

            <motion.div variants={stagger} className="grid grid-cols-3 gap-6 mb-12">
              {[["3", "generáció"], ["100%", "természetes"], ["0", "tartósítószer"]].map(([num, label], i) => (
                <motion.div key={i} variants={fadeUp} className="flex flex-col">
                  <span className="font-serif text-4xl font-semibold text-wheat-500 mb-1">{num}</span>
                  <span className="text-brown-600 text-xs uppercase tracking-widest font-medium">{label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.a variants={fadeUp} href="#" className="inline-flex items-center gap-3 text-brown-800 font-medium text-sm uppercase tracking-widest hover:text-wheat-500 transition-colors group">
              Teljes történetünk
              <span className="w-8 h-[1px] bg-current block group-hover:w-14 transition-all duration-300"></span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ── PRODUCTS GRID ────────────────────────────────────────────────────── */}
      <section className="py-32 md:py-40 px-6 bg-cream-100">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="max-w-7xl mx-auto mb-20 flex flex-col md:flex-row justify-between items-end gap-8"
        >
          <div>
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-5">
              <span className="h-[1px] w-10 bg-wheat-500 block"></span>
              <span className="text-wheat-600 text-xs uppercase tracking-[0.25em] font-semibold">Napi kínálat</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl lg:text-6xl text-brown-900 font-medium leading-tight">
              Ma reggel<br /><span className="text-wheat-500 italic">frissen sütöttük.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="text-brown-500 font-light max-w-sm leading-relaxed md:text-right">
            Minden termékünk aznap reggel készül. Ha elfogyott, holnap újra itt van — de hamarabb gyere!
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((p, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="bg-cream-50 rounded-[1.75rem] overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-500"
            >
              {/* Photo */}
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-107"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
                {/* Tag */}
                <div className="absolute top-4 left-4 bg-cream-50/90 backdrop-blur-sm text-brown-700 text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full">
                  {p.tag}
                </div>
              </div>
              {/* Content */}
              <div className="p-7">
                <h3 className="font-serif text-2xl text-brown-900 mb-2 group-hover:text-wheat-600 transition-colors duration-300">{p.name}</h3>
                <p className="text-brown-500 text-sm font-light leading-relaxed mb-5">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl text-brown-800 font-medium">{p.price}</span>
                  <button className="text-xs uppercase tracking-widest text-wheat-600 hover:text-wheat-500 font-medium flex items-center gap-1.5 group/btn">
                    Rendelés
                    <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── FULL-BLEED QUOTE BANNER ──────────────────────────────────────────── */}
      <section className="relative py-40 overflow-hidden">
        {/* Background photo */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center bg-fixed" />
        <div className="absolute inset-0 bg-brown-900/70" />
        {/* Grain overlay */}
        <div className="absolute inset-0 flour-texture opacity-60" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        >
          <motion.div variants={fadeUp} className="text-wheat-400 font-serif text-7xl leading-none mb-6 opacity-40">&ldquo;</motion.div>
          <motion.p variants={fadeUp} className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream-50 italic leading-[1.3] mb-10">
            Egy jó kenyér nem receptből készül. Készül figyelemből, türelemből, és abból a titkos összetevőből, amit még nem találtak ki gyárban.
          </motion.p>
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4">
            <span className="w-12 h-[1px] bg-wheat-500 block"></span>
            <span className="text-cream-200 text-sm uppercase tracking-[0.3em] font-light">Arany Borbála, alapító · 1968</span>
            <span className="w-12 h-[1px] bg-wheat-500 block"></span>
          </motion.div>
        </motion.div>
      </section>

      {/* ── GALLERY ─────────────────────────────────────────────────────────── */}
      <section className="py-32 md:py-40 px-6 bg-cream-50 overflow-hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-7xl mx-auto mb-16 flex items-end justify-between"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-brown-900 font-medium">A pékség<br /><span className="text-wheat-500 italic">napjai.</span></h2>
          <div className="hidden md:block text-cream-300 font-serif text-[100px] leading-none pointer-events-none select-none font-bold">03</div>
        </motion.div>

        {/* Staggered row gallery — different heights */}
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800", h: "h-80", delay: 0 },
            { img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&q=80&w=800", h: "h-56 mt-12", delay: 0.08 },
            { img: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&q=80&w=800", h: "h-72", delay: 0.16 },
            { img: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&q=80&w=800", h: "h-64 mt-8", delay: 0.24 },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
              className={`${item.h} relative rounded-2xl overflow-hidden group`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.img})` }}
              />
              <div className="absolute inset-0 bg-brown-900/0 group-hover:bg-brown-900/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-cream-100">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-14 justify-center">
            <span className="h-[1px] w-10 bg-wheat-500 block"></span>
            <span className="text-wheat-600 text-xs uppercase tracking-[0.25em] font-semibold text-center">Mit mondanak rólunk</span>
            <span className="h-[1px] w-10 bg-wheat-500 block"></span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-cream-50 rounded-[1.5rem] p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-wheat-400 text-wheat-400" />
                  ))}
                </div>
                <p className="text-brown-700 font-light leading-relaxed mb-6 italic font-serif text-lg">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-cream-300 flex items-center justify-center text-brown-600 font-semibold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <span className="text-brown-600 font-medium text-sm">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer className="bg-brown-900 pt-28 pb-10 px-6 overflow-hidden relative">

        {/* Giant background wordmark */}
        <div className="absolute bottom-8 left-0 w-full overflow-hidden flex justify-center pointer-events-none select-none">
          <span className="font-serif text-[20vw] font-bold leading-none whitespace-nowrap text-cream-50 opacity-[0.025]">PÉKSÉG</span>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">

            {/* Brand col */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="lg:col-span-4"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-2.5 mb-6">
                <div className="w-9 h-9 rounded-full bg-wheat-500 flex items-center justify-center">
                  <Wheat className="w-4.5 h-4.5 text-cream-50" />
                </div>
                <span className="font-serif text-xl font-semibold text-cream-100">Arany Búzakalász<span className="text-wheat-400">.</span></span>
              </motion.div>
              <motion.p variants={fadeUp} className="text-brown-400 font-light mb-10 max-w-xs leading-relaxed">
                Kézműves pékség a szív közepén. Hajnali négytől sütünk, hogy reggel frissen találhass minket.
              </motion.p>
              <motion.div variants={stagger} className="flex gap-4">
                {[Instagram, Facebook, Mail].map((Icon, i) => (
                  <motion.a
                    key={i} href="#" variants={slideLeft}
                    className="w-10 h-10 rounded-full border border-brown-700 flex items-center justify-center text-brown-400 hover:border-wheat-500 hover:text-wheat-400 transition-all duration-300 hover:-translate-y-1"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Info cols */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="lg:col-span-4 space-y-8"
            >
              <motion.h4 variants={fadeUp} className="text-cream-200 font-medium text-sm uppercase tracking-widest mb-6">Nyitvatartás</motion.h4>
              {[
                ["Hétfő – Péntek", "06:00 – 18:00"],
                ["Szombat", "06:00 – 14:00"],
                ["Vasárnap", "07:00 – 12:00"],
              ].map(([day, hours], i) => (
                <motion.div key={i} variants={fadeUp} className="flex justify-between items-center border-b border-brown-800 pb-3">
                  <span className="text-brown-400 font-light text-sm">{day}</span>
                  <span className="text-cream-200 font-medium text-sm">{hours}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Map / contact */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="lg:col-span-4 space-y-6"
            >
              <motion.h4 variants={fadeUp} className="text-cream-200 font-medium text-sm uppercase tracking-widest mb-6">Elérhetőség</motion.h4>
              {[
                { Icon: MapPin, t1: "1054 Budapest", t2: "Fő utca 28." },
                { Icon: Phone, t1: "+36 1 234 5678", t2: "Rendelés és érdeklődés" },
                { Icon: Mail, t1: "hello@aranybuza.hu", t2: "Írj nekünk" },
              ].map(({ Icon, t1, t2 }, i) => (
                <motion.div key={i} variants={fadeUp} className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl border border-brown-700 flex items-center justify-center group-hover:border-wheat-500 group-hover:bg-wheat-500/10 transition-all duration-300 flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-wheat-400" />
                  </div>
                  <div>
                    <p className="text-cream-200 font-medium text-sm">{t1}</p>
                    <p className="text-brown-500 font-light text-xs">{t2}</p>
                  </div>
                </motion.div>
              ))}

              {/* Embedded map */}
              <motion.div
                variants={fadeIn}
                className="mt-4 h-40 rounded-2xl overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-brown-700/40 pointer-events-none hover:bg-transparent transition-colors duration-500 mix-blend-color z-10"></div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2695.538561141724!2d19.049405615626356!3d47.49896747917726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDI5JzU2LjMiTiAxOcKwMDMnMDUuNyJF!5e0!3m2!1sen!2shu!4v1655000000000!5m2!1sen!2shu"
                  width="100%" height="100%"
                  style={{ border: 0, filter: 'sepia(0.5) contrast(1.1) brightness(0.75)' }}
                  allowFullScreen={false} loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-brown-800">
            <p className="text-brown-600 text-xs font-light tracking-widest uppercase">
              © 2026 Arany Búzakalász Pékség. Minden jog fenntartva.
            </p>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-wheat-500" />
              <span className="text-brown-500 text-xs">Ma reggel 04:00 óta sütünk</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
