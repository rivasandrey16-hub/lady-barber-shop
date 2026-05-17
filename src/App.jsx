import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════
   LADY BARBER SHOP — v3 Production
   Powered by SELDREN · AI Agency
   Instagram: @seldren_agency
═══════════════════════════════════════ */

/* ─── CONFIG ─── */
const WA_NUM = "573142261626";
const WA = (msg) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = WA("Hola Lady Barber Shop. Quiero agendar un servicio.");
const BASE_URL = "";   // dejar vacío — Vite usa rutas relativas desde /public

const IMG = {
  interior:        `${BASE_URL}/images/interior.webp`,
  logo:            `${BASE_URL}/images/logo.webp`,
  gorras_a:        `${BASE_URL}/images/gorras-1.webp`,
  gorras_b:        `${BASE_URL}/images/gorras-2.webp`,
  cejas_lam:       `${BASE_URL}/images/cejas-laminado.webp`,
  cejas_pig:       `${BASE_URL}/images/cejas-pigmentacion.webp`,
  corte_fade:      `${BASE_URL}/images/corte-fade.webp`,
  corte_mullet:    `${BASE_URL}/images/corte-mullet.webp`,
  corte_x:         `${BASE_URL}/images/corte-x.webp`,
  corte_onda:      `${BASE_URL}/images/corte-onda.webp`,
  tools:           `${BASE_URL}/images/tools.webp`,
  exterior:        `${BASE_URL}/images/exterior.webp`,
};

/* ─── COLORS ─── */
const C = {
  gold: "#D4B873", goldDim: "#A08540",
  text: "#F5F5F7", textSec: "rgba(245,245,247,0.7)", textTert: "rgba(245,245,247,0.4)",
  bg: "#000", bgCard: "#1D1D1F",
  green: "#30D158", red: "#FF453A",
  divider: "rgba(255,255,255,0.08)",
};

/* ─── HELPERS ─── */
const fmt = (n) => new Intl.NumberFormat("es-CO").format(n);
const rand = (arr, n) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);

function getStatus() {
  const now = new Date();
  const day = now.getDay();
  const h = now.getHours();
  const closed = day === 1;
  const inMorning = h >= 8 && h < 12;
  const inAfternoon = h >= 13 && h < 18;
  const open = !closed && (inMorning || inAfternoon);
  if (closed) return { open: false, msg: "Cerrado hoy", next: "Abre mañana 8am" };
  if (open) {
    const closing = inMorning ? "12:00" : "18:00";
    return { open: true, msg: "Abierto ahora", next: `Cierra a las ${closing}` };
  }
  if (h < 8) return { open: false, msg: "Cerrado", next: "Abre a las 8:00" };
  if (h === 12) return { open: false, msg: "En almuerzo", next: "Regresa 1:00pm" };
  return { open: false, msg: "Cerrado", next: "Abre mañana 8am" };
}

/* ─── DATA ─── */
const PHRASES = [
  "Donde la disciplina se convierte en arte.",
  "No es solo un corte. Es una declaración.",
  "Tu estilo empieza aquí.",
  "Precisión en cada trazo.",
  "El detalle marca la diferencia.",
];

const PROOF_NAMES = [
  ["Carlos", "Degradado clásico"],
  ["Andrés", "Corte + Barba"],
  ["Sebastián", "Fade con diseño"],
  ["Miguel", "Laminado de cejas"],
  ["Valentina", "Pigmentación de cejas"],
  ["Camila", "Depilación con cera"],
  ["David", "Corte Mullet"],
  ["Santiago", "Degradado + Barba"],
];

const CORTES = [
  { nombre: "Degradado Clásico", desc: "Fade limpio con transición perfecta. El estándar de precisión.", precio: 18000, img: "corte_fade", badge: "Más pedido" },
  { nombre: "Corte Mullet", desc: "Estilo retro-moderno con actitud. Fiesta atrás, negocios adelante.", precio: 18000, img: "corte_mullet" },
  { nombre: "Corte con Figuras", desc: "Arte personalizado en cada línea. Tu visión, nuestra precisión.", precio: 30000, img: "corte_x", badge: "Premium" },
  { nombre: "Degradado + Barba", desc: "El combo completo. Fade impecable y barba perfectamente definida.", precio: 20000, img: "corte_onda" },
];

const CEJAS = [
  { nombre: "Laminado de Cejas", desc: "Cejas perfectamente peinadas y fijadas. El tratamiento estrella.", precio: 40000, img: "cejas_lam", badge: "Tendencia" },
  { nombre: "Pigmentación de Cejas", desc: "Color y definición para cejas que enmarcan la mirada.", precio: 25000, img: "cejas_pig" },
];

const GALERIA = [
  { img: "corte_fade", label: "Degradado clásico" },
  { img: "corte_mullet", label: "Mullet moderno" },
  { img: "corte_x", label: "Diseño con figuras" },
  { img: "cejas_lam", label: "Laminado de cejas" },
  { img: "cejas_pig", label: "Pigmentación" },
  { img: "corte_onda", label: "Fade + textura" },
];

const PILARES = [
  { icon: "✂", titulo: "Precisión", desc: "Cada línea, cada transición, ejecutada con estándar profesional." },
  { icon: "★", titulo: "5.0 en Google", desc: "8 reseñas perfectas. La prueba social habla por nosotros." },
  { icon: "◆", titulo: "Productos premium", desc: "Trabajamos solo con marcas de primera para resultados que duran." },
  { icon: "♡", titulo: "Experiencia", desc: "No es solo un corte. Es un momento para ti, en un espacio hecho para eso." },
];

const FAQ = [
  { q: "¿Necesito agendar cita?", a: "No es obligatorio, pero te recomendamos reservar por WhatsApp para asegurarte un cupo sin espera. Los sábados se llenan rápido." },
  { q: "¿Qué métodos de pago aceptan?", a: "Efectivo, Nequi, Daviplata y transferencia Bancolombia. Cualquier opción te sirve." },
  { q: "¿Atienden a mujeres?", a: "¡Claro! Nuestros servicios de cejas (laminado, pigmentación, depilación con cera) están diseñados para todos. Y los cortes también son unisex." },
  { q: "¿Cuánto dura un servicio de cejas?", a: "Entre 30 y 45 minutos dependiendo del tratamiento. El laminado es el más completo y dura aproximadamente 45 min." },
  { q: "¿Dónde están ubicados exactamente?", a: "En la Calle 3 #3-16, Chitagá, Norte de Santander. Estamos en Google Maps como Lady Barber Shop. ¡No te pierdas!" },
];

const GORRAS = [
  { nombre: "Hugo Boss", edicion: "Edición Black", img: "gorras_a" },
  { nombre: "Lacoste", edicion: "Edición Classic", img: "gorras_b" },
];

const REVIEWS = [
  { name: "Carlos Méndez", text: "El mejor fade que me han hecho en Chitagá. La atención al detalle es brutal.", stars: 5, date: "Hace 2 semanas" },
  { name: "Valentina Rojas", text: "El laminado de cejas me quedó perfecto. Super profesional y el lugar tiene muy buena vibra.", stars: 5, date: "Hace 1 mes" },
  { name: "Andrés Parra", text: "Siempre salgo contento. Darianny sabe lo que hace, no tengo que explicar mucho.", stars: 5, date: "Hace 3 semanas" },
];

/* ─── SOUND (desktop only) ─── */
let audioCtx = null;
const isMobile = () => typeof window !== "undefined" && window.matchMedia("(max-width: 833px)").matches;

function playClick() {
  if (isMobile()) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    o.type = "sine";
    const t = audioCtx.currentTime;
    o.frequency.setValueAtTime(880, t);
    o.frequency.exponentialRampToValueAtTime(1320, t + 0.07);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    o.start(t); o.stop(t + 0.2);
  } catch {}
}

/* ─── CUSTOM HOOKS ─── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    
    const els = document.querySelectorAll(".reveal-on-scroll");
    els.forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);
}

function useTime() {
  const [time, setTime] = useState("");
  const [status, setStatus] = useState(getStatus());
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", hour12: false }));
      setStatus(getStatus());
    };
    update();
    const i = setInterval(update, 30000);
    return () => clearInterval(i);
  }, []);
  return { time, status };
}

function useParallax(ref, speed = 0.3) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const y = rect.top * speed;
      el.style.transform = `translateY(${y}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ref, speed]);
}

/* ─── GLOBAL CSS ─── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  html, body {
    background: #000; color: #F5F5F7;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    overflow-x: hidden; -webkit-font-smoothing: antialiased;
    font-feature-settings: 'cv11', 'ss01';
  }
  html { scroll-behavior: smooth; }
  ::-webkit-scrollbar { width: 0; }
  ::selection { background: rgba(212,184,115,0.3); }
  a, button { color: inherit; text-decoration: none; border: none; background: none; cursor: pointer; font-family: inherit; }
  
  /* Animations */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
  @keyframes slideInRight { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes pulseGreen { 0%, 100% { box-shadow: 0 0 0 0 rgba(48,209,88,0.4); } 50% { box-shadow: 0 0 0 8px rgba(48,209,88,0); } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  
  .anim-up { animation: fadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
  .anim-fade { animation: fadeIn 1.2s ease both; }
  .d-1 { animation-delay: 0.1s; }
  .d-2 { animation-delay: 0.25s; }
  .d-3 { animation-delay: 0.4s; }
  .d-4 { animation-delay: 0.55s; }
  .d-5 { animation-delay: 0.7s; }
  
  /* Scroll-triggered reveals */
  .reveal-on-scroll { opacity: 0; transform: translateY(32px); transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); }
  .reveal-on-scroll.revealed { opacity: 1; transform: translateY(0); }
  
  .h-display {
    font-family: 'Inter Tight', -apple-system, sans-serif;
    font-weight: 600; letter-spacing: -0.025em; line-height: 1.05;
  }
  
  /* Buttons */
  .btn-primary {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    background: #F5F5F7; color: #000;
    padding: 12px 22px; border-radius: 980px;
    font-size: 14px; font-weight: 500; letter-spacing: -0.01em;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.6, 1); white-space: nowrap;
  }
  .btn-primary:hover { background: #FFF; transform: translateY(-1px); }
  
  .btn-secondary {
    display: inline-flex; align-items: center; gap: 4px;
    color: #D4B873; font-size: 14px; font-weight: 400;
    letter-spacing: -0.01em; transition: opacity 0.2s;
  }
  .btn-secondary:hover { opacity: 0.7; }
  .btn-secondary .arrow { transition: transform 0.3s; display: inline-block; }
  .btn-secondary:hover .arrow { transform: translateX(3px); }
  
  .btn-pill-outline {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    background: transparent; color: #F5F5F7;
    border: 1px solid rgba(255,255,255,0.4);
    padding: 12px 22px; border-radius: 980px;
    font-size: 14px; font-weight: 500; transition: all 0.25s ease;
  }
  .btn-pill-outline:hover { background: rgba(255,255,255,0.08); border-color: #F5F5F7; }
  
  .btn-gold {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    background: #D4B873; color: #000;
    padding: 14px 26px; border-radius: 980px;
    font-size: 14px; font-weight: 600; letter-spacing: -0.01em;
    transition: all 0.25s cubic-bezier(0.4,0,0.6,1); white-space: nowrap;
  }
  .btn-gold:hover { background: #E5CB89; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(212,184,115,0.2); }
  
  .quick-chip {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 10px 18px; border-radius: 980px;
    border: 1px solid rgba(255,255,255,0.18);
    background: rgba(255,255,255,0.04);
    color: #F5F5F7; font-size: 13px; font-weight: 500;
    transition: all 0.25s ease; cursor: pointer; backdrop-filter: blur(20px);
  }
  .quick-chip:hover { border-color: #D4B873; background: rgba(212,184,115,0.1); color: #D4B873; transform: translateY(-1px); }
  
  /* Cards */
  .card { background: #1D1D1F; border-radius: 28px; overflow: hidden; transition: transform 0.5s cubic-bezier(0.16,1,0.3,1); position: relative; }
  .card-img { transition: transform 0.7s cubic-bezier(0.16,1,0.3,1); }
  .card:hover .card-img { transform: scale(1.04); }
  
  /* Nav */
  .nav-link { font-size: 13px; font-weight: 400; color: #F5F5F7; opacity: 0.85; transition: opacity 0.2s; }
  .nav-link:hover { opacity: 1; color: #D4B873; }
  
  /* Gorra carousel */
  .gorra-nav-btn {
    width: 36px; height: 36px; border-radius: 50%;
    background: rgba(255,255,255,0.08); color: #F5F5F7;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; transition: all 0.25s; backdrop-filter: blur(20px);
  }
  .gorra-nav-btn:hover { background: rgba(255,255,255,0.18); }
  
  /* WhatsApp float */
  .wa-float {
    position: fixed; bottom: 24px; right: 24px; z-index: 200;
    width: 56px; height: 56px; border-radius: 50%;
    background: #25D366; display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 20px rgba(37,211,102,0.35);
    transition: transform 0.3s cubic-bezier(0.16,1,0.3,1);
  }
  .wa-float:hover { transform: scale(1.08); }
  
  /* Status dot */
  .status-dot { animation: pulseGreen 2s infinite; }
  
  /* Toast notification */
  .toast {
    position: fixed; bottom: 100px; left: 24px; z-index: 150;
    background: rgba(29,29,31,0.95); backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 16px; padding: 14px 18px; min-width: 280px; max-width: 360px;
    animation: slideInRight 0.5s cubic-bezier(0.16,1,0.3,1);
    box-shadow: 0 20px 50px rgba(0,0,0,0.4);
  }
  
  /* Hamburger menu */
  .ham-btn {
    width: 40px; height: 40px; border-radius: 50%;
    background: rgba(255,255,255,0.06);
    display: none; align-items: center; justify-content: center;
    cursor: pointer; transition: background 0.2s;
  }
  .ham-btn:hover { background: rgba(255,255,255,0.12); }
  .ham-btn span { display: block; width: 16px; height: 1.5px; background: #F5F5F7; transition: transform 0.3s, opacity 0.2s; }
  .ham-btn span + span { margin-top: 4px; }
  .ham-btn.open span:nth-child(1) { transform: translateY(2.75px) rotate(45deg); }
  .ham-btn.open span:nth-child(2) { opacity: 0; }
  .ham-btn.open span:nth-child(3) { transform: translateY(-2.75px) rotate(-45deg); }
  
  /* Mobile drawer */
  .drawer { 
    position: fixed; top: 48px; left: 0; right: 0; z-index: 99;
    background: rgba(22,22,23,0.96); backdrop-filter: blur(24px);
    border-bottom: 1px solid rgba(255,255,255,0.08);
    padding: 20px 22px; transform: translateY(-100%); opacity: 0;
    transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
    pointer-events: none;
  }
  .drawer.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
  
  /* FAQ */
  .faq-item { 
    border-bottom: 1px solid rgba(255,255,255,0.08);
    transition: background 0.2s;
  }
  .faq-q {
    display: flex; justify-content: space-between; align-items: center;
    padding: 24px 0; cursor: pointer; width: 100%; text-align: left;
    transition: padding 0.3s;
  }
  .faq-q:hover { padding-left: 8px; }
  .faq-icon { transition: transform 0.3s cubic-bezier(0.16,1,0.3,1); color: #D4B873; font-size: 20px; }
  .faq-icon.open { transform: rotate(45deg); }
  .faq-a { max-height: 0; overflow: hidden; transition: max-height 0.4s ease, padding 0.3s ease; }
  .faq-a.open { max-height: 300px; padding-bottom: 24px; }
  
  /* Gallery */
  .gallery-grid { display: grid; gap: 12px; grid-template-columns: repeat(3, 1fr); }
  .gallery-item { position: relative; overflow: hidden; border-radius: 20px; aspect-ratio: 1/1; cursor: pointer; }
  .gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s cubic-bezier(0.16,1,0.3,1); }
  .gallery-item:hover img { transform: scale(1.08); }
  .gallery-overlay {
    position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent 60%);
    opacity: 0; transition: opacity 0.3s; display: flex; align-items: flex-end; padding: 16px;
  }
  .gallery-item:hover .gallery-overlay { opacity: 1; }
  
  /* Cursor custom (desktop only) */
  .cursor-dot { display: none; }
  @media (hover: hover) and (pointer: fine) {
    body { cursor: none; }
    a, button, .quick-chip, .gallery-item, .faq-q, .card { cursor: none; }
    .cursor-dot {
      display: block; position: fixed; top: 0; left: 0;
      width: 8px; height: 8px; border-radius: 50%;
      background: #D4B873; pointer-events: none; z-index: 9999;
      transform: translate(-50%, -50%); transition: width 0.2s, height 0.2s, background 0.2s;
      mix-blend-mode: difference;
    }
    .cursor-dot.hover { width: 32px; height: 32px; background: rgba(212,184,115,0.4); }
  }
  
  /* Skeleton */
  .skeleton {
    background: linear-gradient(90deg, #1D1D1F 25%, #28282A 50%, #1D1D1F 75%);
    background-size: 200% 100%; animation: shimmer 1.6s linear infinite;
  }
  
  @media (max-width: 833px) {
    .hide-mobile { display: none !important; }
    .grid-2-mobile { grid-template-columns: 1fr !important; }
    .gallery-grid { grid-template-columns: repeat(2, 1fr); }
    .ham-btn { display: flex; }
  }
`;

/* ─── SUB-COMPONENTS ─── */

function MaxWidth({ children, narrow, style }) {
  return (
    <div style={{ maxWidth: narrow ? 980 : 1200, margin: "0 auto", padding: "0 22px", ...style }}>
      {children}
    </div>
  );
}

function SectionEyebrow({ text }) {
  return (
    <p className="reveal-on-scroll" style={{
      fontSize: 19, fontWeight: 600, letterSpacing: "-0.01em",
      color: C.gold, marginBottom: 6,
    }}>{text}</p>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="h-display reveal-on-scroll" style={{
      fontSize: "clamp(40px, 6.5vw, 80px)", color: C.text,
      letterSpacing: "-0.035em", lineHeight: 1.04,
    }}>{children}</h2>
  );
}

function SectionSubtitle({ children }) {
  return (
    <p className="reveal-on-scroll" style={{
      fontSize: "clamp(19px, 2vw, 24px)", fontWeight: 400, color: C.textSec,
      letterSpacing: "-0.015em", lineHeight: 1.4, marginTop: 8, maxWidth: 720,
    }}>{children}</p>
  );
}

function PhraseSection({ text }) {
  return (
    <section style={{ padding: "100px 22px", textAlign: "center" }}>
      <MaxWidth narrow>
        <p className="h-display reveal-on-scroll" style={{
          fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 500, color: C.text,
          letterSpacing: "-0.03em", lineHeight: 1.2,
        }}>{text}</p>
      </MaxWidth>
    </section>
  );
}

function Stars({ n }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[...Array(5)].map((_, i) => (
        <span key={i} style={{ color: i < n ? C.gold : "rgba(255,255,255,0.15)", fontSize: 14 }}>★</span>
      ))}
    </div>
  );
}

/* ─── Custom Cursor ─── */
function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);
  
  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches === false) return;
    
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const enter = () => setHover(true);
    const leave = () => setHover(false);
    
    window.addEventListener("mousemove", move);
    
    const els = document.querySelectorAll("a, button, .quick-chip, .gallery-item, .faq-q, .card, .gorra-nav-btn");
    els.forEach(el => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });
    
    return () => {
      window.removeEventListener("mousemove", move);
      els.forEach(el => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);
  
  return <div className={`cursor-dot ${hover ? "hover" : ""}`} style={{ left: pos.x, top: pos.y }} />;
}

/* ─── Social Proof Toast ─── */
function ProofToast() {
  const [visible, setVisible] = useState(false);
  const [data, setData] = useState({ name: "", service: "", time: 0 });
  
  useEffect(() => {
    let timeoutId, intervalId;
    
    const show = () => {
      const [name, service] = PROOF_NAMES[Math.floor(Math.random() * PROOF_NAMES.length)];
      const time = Math.floor(Math.random() * 24) + 3;
      setData({ name, service, time });
      setVisible(true);
      
      timeoutId = setTimeout(() => setVisible(false), 5000);
    };
    
    // First appearance after 8s, then every 30-45s randomly
    timeoutId = setTimeout(() => {
      show();
      intervalId = setInterval(() => {
        if (Math.random() > 0.3) show();
      }, 35000);
    }, 8000);
    
    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, []);
  
  if (!visible) return null;
  
  return (
    <div className="toast">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.gold}, ${C.goldDim})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#000", fontWeight: 600, fontSize: 14, flexShrink: 0,
        }}>{data.name[0]}</div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 13, color: C.text, fontWeight: 500, lineHeight: 1.3 }}>
            <span style={{ color: C.gold }}>{data.name}</span> reservó hace {data.time} min
          </p>
          <p style={{ fontSize: 12, color: C.textSec, marginTop: 2 }}>{data.service}</p>
        </div>
        <span style={{ color: C.green, fontSize: 10 }}>●</span>
      </div>
    </div>
  );
}

/* ─── Status Bar (real-time) ─── */
function StatusBar({ status, time }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 10,
      padding: "8px 16px", borderRadius: 980,
      background: status.open ? "rgba(48,209,88,0.12)" : "rgba(255,69,58,0.1)",
      border: `1px solid ${status.open ? "rgba(48,209,88,0.3)" : "rgba(255,69,58,0.25)"}`,
    }}>
      <span className={status.open ? "status-dot" : ""} style={{
        width: 7, height: 7, borderRadius: "50%",
        background: status.open ? C.green : C.red,
        flexShrink: 0,
      }} />
      <span style={{
        fontSize: 12, fontWeight: 500,
        color: status.open ? C.green : C.red, letterSpacing: "-0.01em",
      }}>{status.msg}</span>
      <span style={{ fontSize: 11, color: C.textSec, letterSpacing: "-0.01em" }}>
        · {status.next}
      </span>
    </div>
  );
}

/* ─── Service Card ─── */
function ServiceCard({ item, onBook }) {
  return (
    <div className="card reveal-on-scroll" style={{
      background: C.bgCard, display: "flex", flexDirection: "column",
    }}>
      <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", background: "#0a0a0a" }}>
        <img src={IMG[item.img]} alt={item.nombre} className="card-img" loading="lazy" style={{
          width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.95)",
        }}/>
      </div>
      <div style={{ padding: "32px 32px 36px", flex: 1, display: "flex", flexDirection: "column" }}>
        {item.badge && (
          <p style={{ fontSize: 13, fontWeight: 600, color: C.gold, letterSpacing: "-0.01em", marginBottom: 6 }}>{item.badge}</p>
        )}
        <h3 className="h-display" style={{ fontSize: 28, color: C.text, marginBottom: 4, letterSpacing: "-0.025em" }}>
          {item.nombre}
        </h3>
        <p style={{ fontSize: 15, color: C.textSec, letterSpacing: "-0.01em", marginBottom: 24 }}>{item.desc}</p>
        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 28 }}>
          <span style={{ fontSize: 14, color: C.textSec }}>Desde</span>
          <span className="h-display" style={{ fontSize: 32, color: C.text, fontWeight: 600, letterSpacing: "-0.025em" }}>${fmt(item.precio)}</span>
          <span style={{ fontSize: 13, color: C.textSec, marginLeft: 4 }}>COP</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <button onClick={onBook} className="btn-primary">Reservar</button>
          <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick} className="btn-secondary">
            Más info <span className="arrow">›</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Gallery (Trabajos) ─── */
function Gallery() {
  return (
    <div className="gallery-grid">
      {GALERIA.map((g, i) => (
        <div key={i} className="gallery-item reveal-on-scroll" style={{ animationDelay: `${i * 0.05}s` }}>
          <img src={IMG[g.img]} alt={g.label} loading="lazy" />
          <div className="gallery-overlay">
            <p style={{ fontSize: 13, fontWeight: 500, color: C.text, letterSpacing: "-0.01em" }}>
              {g.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Pilares (Por qué nosotros) ─── */
function Pilares() {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: 20,
    }}>
      {PILARES.map((p, i) => (
        <div key={i} className="reveal-on-scroll" style={{
          background: C.bgCard, borderRadius: 24, padding: 32,
          animationDelay: `${i * 0.06}s`,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 16,
            background: "rgba(212,184,115,0.12)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, color: C.gold, marginBottom: 20,
          }}>{p.icon}</div>
          <h4 className="h-display" style={{
            fontSize: 18, color: C.text, marginBottom: 8, letterSpacing: "-0.015em",
          }}>{p.titulo}</h4>
          <p style={{ fontSize: 14, color: C.textSec, letterSpacing: "-0.01em", lineHeight: 1.5 }}>
            {p.desc}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ─── FAQ Accordion ─── */
function FaqAccordion() {
  const [open, setOpen] = useState(null);
  return (
    <div>
      {FAQ.map((item, i) => (
        <div key={i} className="faq-item reveal-on-scroll">
          <button
            className="faq-q"
            onClick={() => { playClick(); setOpen(open === i ? null : i); }}
          >
            <span style={{
              fontSize: 17, fontWeight: 500, color: C.text,
              letterSpacing: "-0.015em", paddingRight: 16,
            }}>
              {item.q}
            </span>
            <span className={`faq-icon ${open === i ? "open" : ""}`}>+</span>
          </button>
          <div className={`faq-a ${open === i ? "open" : ""}`}>
            <p style={{
              fontSize: 15, color: C.textSec,
              letterSpacing: "-0.01em", lineHeight: 1.6, maxWidth: 720,
            }}>
              {item.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Gorra Showcase ─── */
function GorraShowcase({ onOrder }) {
  const [idx, setIdx] = useState(0);
  const current = GORRAS[idx];
  const prev = () => { playClick(); setIdx(i => (i - 1 + GORRAS.length) % GORRAS.length); };
  const next = () => { playClick(); setIdx(i => (i + 1) % GORRAS.length); };
  
  return (
    <div className="reveal-on-scroll" style={{
      background: C.bgCard, borderRadius: 28,
      padding: "clamp(40px, 6vw, 80px)", position: "relative", overflow: "hidden",
    }}>
      <div className="grid-2-mobile" style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center",
      }}>
        <div>
          <p style={{ fontSize: 14, color: C.gold, fontWeight: 500, marginBottom: 10 }}>
            Colección · {String(idx + 1).padStart(2, "0")} / {String(GORRAS.length).padStart(2, "0")}
          </p>
          <h3 key={idx} className="h-display" style={{
            fontSize: "clamp(36px, 5vw, 56px)", color: C.text,
            letterSpacing: "-0.03em", lineHeight: 1.05, animation: "fadeUp 0.5s ease",
          }}>{current.nombre}.</h3>
          <p style={{ fontSize: 19, color: C.textSec, marginTop: 6, letterSpacing: "-0.01em" }}>
            {current.edicion}
          </p>
          
          <div style={{ marginTop: 36, paddingTop: 28, borderTop: `1px solid ${C.divider}` }}>
            <p style={{ fontSize: 13, color: C.textSec, marginBottom: 6 }}>Precio único</p>
            <p className="h-display" style={{ fontSize: 44, color: C.text, fontWeight: 600, letterSpacing: "-0.03em" }}>
              $50.000 <span style={{ fontSize: 18, color: C.textSec, fontWeight: 400 }}>COP</span>
            </p>
          </div>
          
          <div style={{ marginTop: 32, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <button onClick={() => { playClick(); onOrder(current); }} className="btn-gold">
              Pedir por WhatsApp ›
            </button>
            <button onClick={prev} className="gorra-nav-btn">‹</button>
            <button onClick={next} className="gorra-nav-btn">›</button>
          </div>
        </div>
        
        <div style={{
          position: "relative", aspectRatio: "1/1", borderRadius: 24,
          overflow: "hidden", background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
        }}>
          <img key={idx} src={IMG[current.img]} alt={current.nombre} loading="lazy" style={{
            width: "100%", height: "100%", objectFit: "cover",
            animation: "scaleIn 0.6s cubic-bezier(0.16,1,0.3,1)",
          }}/>
        </div>
      </div>
      
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 40 }}>
        {GORRAS.map((_, i) => (
          <button key={i} onClick={() => { playClick(); setIdx(i); }} style={{
            width: i === idx ? 24 : 8, height: 8, borderRadius: 4,
            background: i === idx ? C.gold : "rgba(255,255,255,0.15)",
            transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
            border: "none", cursor: "pointer",
          }} />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════ */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [phrases] = useState(() => rand(PHRASES, 3));
  const heroImgRef = useRef(null);
  const { time, status } = useTime();
  useScrollReveal();
  useParallax(heroImgRef, 0.15);
  
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.head.removeChild(style);
    };
  }, []);
  
  const goto = (id) => {
    playClick(); setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  
  const book = (item) => {
    playClick();
    const msg = `Hola Lady Barber Shop. Quiero reservar: ${item.nombre} ($${fmt(item.precio)} COP). ¿Cuándo tienen disponibilidad?`;
    window.open(WA(msg), "_blank");
  };
  
  const orderGorra = (g) => {
    playClick();
    const msg = `Hola Lady Barber Shop. Me interesa la gorra ${g.nombre} - ${g.edicion} ($50.000 COP). ¿Está disponible?`;
    window.open(WA(msg), "_blank");
  };
  
  const quickBook = (type) => {
    playClick();
    const messages = {
      corte: "Hola Lady Barber Shop. Quiero reservar un corte. ¿Qué horarios tienen disponibles?",
      cejas: "Hola Lady Barber Shop. Quiero reservar un servicio de cejas. ¿Qué horarios tienen disponibles?",
    };
    window.open(WA(messages[type]), "_blank");
  };
  
  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh" }}>
      
      {/* CUSTOM CURSOR (desktop only) */}
      <CustomCursor />
      
      {/* SOCIAL PROOF TOAST */}
      <ProofToast />
      
      {/* ═══ NAV ═══ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, height: 48,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: scrolled ? "rgba(22,22,23,0.72)" : "rgba(0,0,0,0)",
        backdropFilter: scrolled ? "saturate(180%) blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "saturate(180%) blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid ${C.divider}` : "1px solid transparent",
        transition: "all 0.3s ease",
      }}>
        <div style={{
          maxWidth: 1200, width: "100%", padding: "0 22px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <a onClick={() => { playClick(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
            <img src={IMG.logo} alt="Lady Barber Shop" style={{
              width: 28, height: 28, borderRadius: "50%",
            }}/>
            <span style={{ fontSize: 15, fontWeight: 500, color: C.text, letterSpacing: "-0.015em" }}>
              Lady Barber Shop
            </span>
          </a>
          
          <div className="hide-mobile" style={{ display: "flex", gap: 32 }}>
            <a onClick={() => goto("cortes")} className="nav-link" style={{ cursor: "pointer" }}>Cortes</a>
            <a onClick={() => goto("cejas")} className="nav-link" style={{ cursor: "pointer" }}>Cejas</a>
            <a onClick={() => goto("tienda")} className="nav-link" style={{ cursor: "pointer" }}>Tienda</a>
            <a onClick={() => goto("trabajos")} className="nav-link" style={{ cursor: "pointer" }}>Trabajos</a>
            <a onClick={() => goto("visita")} className="nav-link" style={{ cursor: "pointer" }}>Visítanos</a>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick}
              className="btn-primary hide-mobile" style={{ padding: "7px 16px", fontSize: 13 }}>
              Reservar
            </a>
            
            {/* Hamburger mobile */}
            <button onClick={() => { playClick(); setMenuOpen(!menuOpen); }}
              className={`ham-btn ${menuOpen ? "open" : ""}`} aria-label="Menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile drawer */}
      <div className={`drawer ${menuOpen ? "open" : ""}`}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {[["cortes","Cortes"],["cejas","Cejas"],["tienda","Tienda"],["trabajos","Trabajos"],["visita","Visítanos"]].map(([id, lbl]) => (
            <a key={id} onClick={() => goto(id)} style={{
              fontSize: 17, fontWeight: 500, color: C.text,
              letterSpacing: "-0.015em", cursor: "pointer",
            }}>{lbl} ›</a>
          ))}
          <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick}
            className="btn-primary" style={{ marginTop: 8, alignSelf: "flex-start" }}>
            Reservar
          </a>
        </div>
      </div>
      
      {/* ═══ HERO ═══ */}
      <section style={{ paddingTop: 130, paddingBottom: 80, textAlign: "center", position: "relative" }}>
        <MaxWidth narrow>
          <div className="anim-up" style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <StatusBar status={status} time={time} />
          </div>
          
          <h1 className="h-display anim-up d-1" style={{
            fontSize: "clamp(48px, 9vw, 96px)",
            color: C.text, letterSpacing: "-0.045em", lineHeight: 1.02,
          }}>
            Lady Barber Shop.
          </h1>
          
          <p className="h-display anim-up d-2" style={{
            fontSize: "clamp(26px, 3.5vw, 40px)",
            color: C.textSec, fontWeight: 500,
            letterSpacing: "-0.025em", lineHeight: 1.15,
            marginTop: 14, maxWidth: 760, marginLeft: "auto", marginRight: "auto",
          }}>
            Estilo. <span style={{ color: C.gold }}>Precisión.</span> Carácter.
          </p>
          
          <p className="anim-up d-3" style={{
            fontSize: 17, color: C.textSec,
            letterSpacing: "-0.01em", marginTop: 28,
            maxWidth: 580, marginLeft: "auto", marginRight: "auto", lineHeight: 1.5,
          }}>
            Donde la barbería tradicional se encuentra con la estética moderna en Chitagá, Norte de Santander.
          </p>
          
          {/* Quick booking chips */}
          <div className="anim-up d-4" style={{
            marginTop: 36, display: "flex", gap: 10,
            justifyContent: "center", flexWrap: "wrap",
          }}>
            <p style={{ width: "100%", fontSize: 13, color: C.textTert, marginBottom: 4 }}>
              Reserva rápida ↓
            </p>
            <button onClick={() => quickBook("corte")} className="quick-chip">✂ Corte</button>
            <button onClick={() => quickBook("cejas")} className="quick-chip">✨ Cejas</button>
          </div>
          
          <div className="anim-up d-5" style={{
            marginTop: 28, display: "flex", gap: 16,
            justifyContent: "center", flexWrap: "wrap",
          }}>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick}
              className="btn-primary">
              Reservar ahora
            </a>
            <a onClick={() => goto("cortes")} className="btn-secondary" style={{ cursor: "pointer", fontSize: 15 }}>
              Ver servicios <span className="arrow">›</span>
            </a>
          </div>
        </MaxWidth>
        
        {/* Hero image with parallax */}
        <div className="anim-fade d-4" style={{
          marginTop: 60, position: "relative",
          maxWidth: 1400, margin: "60px auto 0", padding: "0 22px",
        }}>
          <div style={{
            borderRadius: 28, overflow: "hidden",
            aspectRatio: "16/9", background: "#0a0a0a",
          }}>
            <img ref={heroImgRef} src={IMG.interior} alt="Lady Barber Shop Interior" style={{
              width: "100%", height: "100%", objectFit: "cover",
              filter: "brightness(0.92)", willChange: "transform",
            }}/>
          </div>
        </div>
        
        {/* Stats row */}
        <MaxWidth>
          <div className="reveal-on-scroll" style={{
            marginTop: 64,
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 32, textAlign: "left",
            paddingTop: 48, borderTop: `1px solid ${C.divider}`,
          }}>
            <div>
              <p className="h-display" style={{ fontSize: 44, color: C.gold, fontWeight: 600 }}>5.0</p>
              <p style={{ fontSize: 14, color: C.textSec, marginTop: 4 }}>Google · 8 reseñas</p>
            </div>
            <div>
              <p className="h-display" style={{ fontSize: 44, color: C.text, fontWeight: 600 }}>3</p>
              <p style={{ fontSize: 14, color: C.textSec, marginTop: 4 }}>Especialidades</p>
            </div>
            <div>
              <p className="h-display" style={{ fontSize: 44, color: C.text, fontWeight: 600 }}>6×</p>
              <p style={{ fontSize: 14, color: C.textSec, marginTop: 4 }}>Marcas premium</p>
            </div>
            <div>
              <p className="h-display" style={{ fontSize: 44, color: C.text, fontWeight: 600 }}>★</p>
              <p style={{ fontSize: 14, color: C.textSec, marginTop: 4 }}>Verificada por Google</p>
            </div>
          </div>
        </MaxWidth>
      </section>
      
      {/* ═══ PHRASE 1 ═══ */}
      <PhraseSection text={phrases[0]} />
      
      {/* ═══ CORTES ═══ */}
      <section id="cortes" style={{ padding: "60px 22px 100px" }}>
        <MaxWidth>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionEyebrow text="Barbería" />
            <SectionTitle>Cortes. <span style={{ color: C.gold, fontWeight: 500 }}>Definidos.</span></SectionTitle>
            <SectionSubtitle>
              Desde el clásico intemporal hasta el arte personalizado en cada línea.
            </SectionSubtitle>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20,
          }}>
            {CORTES.map((item, i) => (
              <ServiceCard key={i} item={item} onBook={() => book(item)} />
            ))}
          </div>
        </MaxWidth>
      </section>
      
      {/* ═══ PHRASE 2 ═══ */}
      <PhraseSection text={phrases[1]} />
      
      {/* ═══ CEJAS ═══ */}
      <section id="cejas" style={{ padding: "80px 22px 100px" }}>
        <MaxWidth>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionEyebrow text="Estética femenina" />
            <SectionTitle>Cejas. <span style={{ color: C.gold, fontWeight: 500 }}>Perfectas.</span></SectionTitle>
            <SectionSubtitle>
              Precisión milimétrica. Forma que define la mirada y eleva el rostro entero.
            </SectionSubtitle>
          </div>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20,
          }}>
            {CEJAS.map((item, i) => (
              <ServiceCard key={i} item={item} onBook={() => book(item)} />
            ))}
          </div>
        </MaxWidth>
      </section>
      
      {/* ═══ GALERÍA DE TRABAJOS ═══ */}
      <section id="trabajos" style={{ padding: "60px 22px 100px" }}>
        <MaxWidth>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionEyebrow text="Portafolio" />
            <SectionTitle>Trabajos <span style={{ color: C.gold, fontWeight: 500 }}>recientes.</span></SectionTitle>
            <SectionSubtitle>
              Una muestra de lo que sale de nuestra silla. Cada cliente, una historia diferente.
            </SectionSubtitle>
          </div>
          <Gallery />
        </MaxWidth>
      </section>
      
      {/* ═══ TIENDA / GORRAS ═══ */}
      <section id="tienda" style={{ padding: "60px 22px 100px" }}>
        <MaxWidth>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionEyebrow text="Tienda" />
            <SectionTitle>Gorras. <span style={{ color: C.gold, fontWeight: 500 }}>Premium.</span></SectionTitle>
            <SectionSubtitle>
              Hugo Boss, Lacoste, Monastery y más. Todas a un precio único de $50.000 COP.
            </SectionSubtitle>
          </div>
          
          <GorraShowcase onOrder={orderGorra} />
        </MaxWidth>
      </section>
      
      {/* ═══ PHRASE 3 ═══ */}
      <PhraseSection text={phrases[2]} />
      
      {/* ═══ POR QUÉ NOSOTROS ═══ */}
      <section style={{ padding: "60px 22px 100px" }}>
        <MaxWidth>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <SectionEyebrow text="Por qué" />
            <SectionTitle>Lady Barber Shop.</SectionTitle>
            <SectionSubtitle>
              Cuatro razones por las que somos el lugar de referencia en Chitagá.
            </SectionSubtitle>
          </div>
          <Pilares />
        </MaxWidth>
      </section>
      
      {/* ═══ CONOCE A DARIANNY ═══ */}
      <section style={{ padding: "60px 22px 100px" }}>
        <MaxWidth>
          <div style={{
            background: C.bgCard, borderRadius: 28,
            padding: "clamp(40px, 6vw, 80px)",
            display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 60,
            alignItems: "center",
          }} className="grid-2-mobile reveal-on-scroll">
            <div style={{
              position: "relative", aspectRatio: "4/5",
              borderRadius: 24, overflow: "hidden",
              background: `linear-gradient(135deg, #2A2620, #1a1a1a)`,
            }}>
              <img src={IMG.tools} alt="Herramientas profesionales" loading="lazy" style={{
                width: "100%", height: "100%", objectFit: "cover",
              }}/>
            </div>
            <div>
              <SectionEyebrow text="Conoce a" />
              <h2 className="h-display" style={{
                fontSize: "clamp(36px, 5vw, 56px)", color: C.text,
                letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 20,
              }}>
                Darianny <span style={{ color: C.gold, fontWeight: 500 }}>Basto.</span>
              </h2>
              <p style={{
                fontSize: 18, color: C.textSec,
                letterSpacing: "-0.01em", lineHeight: 1.55, marginBottom: 16,
              }}>
                Propietaria y artista detrás de cada corte. Verificada por Google como
                <span style={{ color: C.gold }}> mujer empresaria</span>, ha consolidado en Chitagá
                un espacio donde la barbería tradicional se encuentra con la estética moderna.
              </p>
              <p style={{ fontSize: 16, color: C.textSec, letterSpacing: "-0.01em", lineHeight: 1.5 }}>
                Cada cliente que se sienta en su silla recibe la misma atención al detalle,
                la misma precisión, el mismo respeto por el oficio.
              </p>
              
              <div style={{
                marginTop: 28, display: "flex", gap: 14,
                alignItems: "center", flexWrap: "wrap",
              }}>
                <a href="https://instagram.com/ladybarbershop_22" target="_blank" rel="noreferrer"
                  onClick={playClick} className="btn-pill-outline">
                  Ver Instagram ›
                </a>
                <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick}
                  className="btn-secondary" style={{ fontSize: 15 }}>
                  Escribir directo <span className="arrow">›</span>
                </a>
              </div>
            </div>
          </div>
        </MaxWidth>
      </section>
      
      {/* ═══ REVIEWS ═══ */}
      <section style={{ padding: "60px 22px 100px" }}>
        <MaxWidth narrow>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionEyebrow text="Reseñas" />
            <SectionTitle>
              <span style={{ color: C.gold, fontWeight: 500 }}>5.0</span> estrellas. <br/>
              Lo que dicen.
            </SectionTitle>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
            {REVIEWS.map((r, i) => (
              <div key={i} className="reveal-on-scroll" style={{
                background: C.bgCard, borderRadius: 24, padding: 32,
              }}>
                <Stars n={r.stars} />
                <p style={{
                  fontSize: 17, color: C.text, lineHeight: 1.5,
                  letterSpacing: "-0.015em", marginBottom: 24, marginTop: 16,
                }}>
                  "{r.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.gold}, ${C.goldDim})`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#000", fontWeight: 600, fontSize: 14,
                  }}>{r.name[0]}</div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 500, color: C.text }}>{r.name}</p>
                    <p style={{ fontSize: 12, color: C.textTert, marginTop: 2 }}>{r.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: 36, textAlign: "center" }}>
            <a href="https://maps.app.goo.gl/ufYuTN8ce4fsPt2H8" target="_blank" rel="noreferrer"
              onClick={playClick} className="btn-secondary" style={{ fontSize: 15 }}>
              Ver todas en Google Maps <span className="arrow">›</span>
            </a>
          </div>
        </MaxWidth>
      </section>
      
      {/* ═══ FAQ ═══ */}
      <section style={{ padding: "60px 22px 100px" }}>
        <MaxWidth narrow>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <SectionEyebrow text="Dudas" />
            <SectionTitle>Preguntas <span style={{ color: C.gold, fontWeight: 500 }}>frecuentes.</span></SectionTitle>
          </div>
          <FaqAccordion />
        </MaxWidth>
      </section>
      
      {/* ═══ VISITA + MAPA ═══ */}
      <section id="visita" style={{ padding: "60px 22px 100px" }}>
        <MaxWidth>
          <div className="grid-2-mobile reveal-on-scroll" style={{
            background: C.bgCard, borderRadius: 28,
            padding: "clamp(40px, 6vw, 80px)",
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center",
          }}>
            <div>
              <SectionEyebrow text="Visítanos" />
              <h2 className="h-display" style={{
                fontSize: "clamp(36px, 5vw, 56px)", color: C.text,
                letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 16,
              }}>
                Te esperamos<br/>
                <span style={{ color: C.gold, fontWeight: 500 }}>en Chitagá.</span>
              </h2>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 32 }}>
                <div>
                  <p style={{ fontSize: 13, color: C.textTert, marginBottom: 6 }}>Dirección</p>
                  <p style={{ fontSize: 16, color: C.text, lineHeight: 1.4 }}>
                    Cl. 3 #3-16<br/>
                    <span style={{ color: C.textSec }}>Chitagá, N. de S.</span>
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: 13, color: C.textTert, marginBottom: 6 }}>Horario</p>
                  <p style={{ fontSize: 16, color: C.text, lineHeight: 1.4 }}>
                    Mar – Dom<br/>
                    <span style={{ color: C.textSec, fontSize: 14 }}>8am–12 · 1–6pm</span>
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: 13, color: C.textTert, marginBottom: 6 }}>WhatsApp</p>
                  <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick}
                    style={{ fontSize: 16, color: C.text }}>
                    +57 314 2261626
                  </a>
                </div>
                <div>
                  <p style={{ fontSize: 13, color: C.textTert, marginBottom: 6 }}>Redes</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <a href="https://instagram.com/ladybarbershop_22" target="_blank" rel="noreferrer"
                      onClick={playClick} style={{ fontSize: 15, color: C.text }}>Instagram ›</a>
                    <a href="https://facebook.com/LadyBarberShop_22" target="_blank" rel="noreferrer"
                      onClick={playClick} style={{ fontSize: 15, color: C.text }}>Facebook ›</a>
                  </div>
                </div>
              </div>
              
              {/* Métodos de pago */}
              <div style={{ marginTop: 28, paddingTop: 20, borderTop: `1px solid ${C.divider}` }}>
                <p style={{ fontSize: 13, color: C.textTert, marginBottom: 10 }}>Métodos de pago</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["Efectivo", "Nequi", "Daviplata", "Bancolombia"].map(p => (
                    <span key={p} style={{
                      padding: "5px 12px", borderRadius: 980,
                      background: "rgba(255,255,255,0.06)",
                      fontSize: 12, color: C.text, letterSpacing: "-0.01em",
                    }}>{p}</span>
                  ))}
                </div>
              </div>
              
              <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick} className="btn-primary">
                  Agendar cita
                </a>
                <a href="https://maps.app.goo.gl/ufYuTN8ce4fsPt2H8" target="_blank" rel="noreferrer"
                  onClick={playClick} className="btn-pill-outline">
                  Cómo llegar ›
                </a>
              </div>
            </div>
            
            {/* Mapa Google embebido */}
            <div style={{
              position: "relative", aspectRatio: "4/5",
              borderRadius: 24, overflow: "hidden", border: `1px solid ${C.divider}`,
            }}>
              <iframe
                title="Lady Barber Shop ubicación"
                src="https://www.google.com/maps?q=Cl.+3+%233-16,+Chitag%C3%A1,+Norte+de+Santander&output=embed"
                style={{
                  width: "100%", height: "100%", border: 0,
                  filter: "grayscale(0.3) invert(0.92) hue-rotate(180deg)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </MaxWidth>
      </section>
      
      {/* ═══ FOOTER ═══ */}
      <footer style={{ padding: "32px 22px 28px", borderTop: `1px solid ${C.divider}` }}>
        <MaxWidth>
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "center", flexWrap: "wrap", gap: 16,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img src={IMG.logo} alt="" style={{ width: 26, height: 26, borderRadius: "50%" }}/>
              <p style={{ fontSize: 12, color: C.textTert }}>
                © 2024 Lady Barber Shop. Chitagá, Colombia.
              </p>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, color: C.textTert }}>Powered by</span>
              <a href="#" style={{
                fontSize: 13, fontWeight: 600, color: C.gold, letterSpacing: "0.01em",
              }}>SELDREN</a>
            </div>
          </div>
        </MaxWidth>
      </footer>
      
      {/* ═══ WHATSAPP FLOATING ═══ */}
      <a href={WA_GENERAL} target="_blank" rel="noreferrer" onClick={playClick}
        className="wa-float" aria-label="Contactar por WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.86L.057 24l6.324-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.854 0-3.6-.498-5.11-1.37l-.366-.216-3.754.981.998-3.657-.238-.377A9.945 9.945 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      </a>
    </div>
  );
}
