import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
    };
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const CtaPrimary = ({ testId, children = "Book your game" }) => (
  <Link
    to="/book"
    data-testid={testId}
    className="inline-flex items-center gap-2.5 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm sm:text-base font-semibold tracking-tight transition-transform duration-200 hover:scale-[1.02]"
  >
    {children} <ArrowRight className="w-4 h-4" />
  </Link>
);

function Hero() {
  return (
    <section className="relative pt-16 sm:pt-24 pb-12 px-5" data-testid="landing-hero">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75 border border-white/15 bg-white/[0.03] px-4 py-1.5 rounded-full" data-testid="landing-hero-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            India&apos;s Sports Booking Network
          </div>
          <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.92] text-5xl sm:text-7xl lg:text-[6.75rem] mt-7 text-white">
            The game<br />
            <span className="text-primary">starts here.</span>
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed">
            Real-time turf &amp; court booking across India. Live slot availability, instant checkout, and seamless QR gate entry.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-9">
            <CtaPrimary testId="landing-hero-book-btn" />
            <a
              href="#explore"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-3.5 text-sm sm:text-base font-medium text-white hover:bg-white hover:text-black transition-colors"
              data-testid="landing-hero-explore-btn"
            >
              Explore NXTPLAY <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={140} className="mt-14 sm:mt-20">
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-card">
            <img src="/img/hero.jpg" alt="Floodlit sports turf at night" className="w-full aspect-[16/9] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 sm:bottom-8 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="font-display font-bold text-2xl sm:text-4xl tracking-tight text-white">
                Lights on. <span className="text-primary">Game on.</span>
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
                Expanding Across India
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200} className="mt-8 grid grid-cols-2 sm:grid-cols-4 border border-white/10 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-white/[0.015]">
          {[
            ["0%", "Booking Commission"],
            ["Live", "Slot Availability"],
            ["QR", "Instant Gate Entry"],
            ["India", "Active & Expanding"],
          ].map(([k, v]) => (
            <div key={v} className="p-5 sm:p-6 text-center sm:text-left">
              <p className="font-display font-bold text-2xl sm:text-3xl text-white">{k}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mt-1">{v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

const STEPS = [
  ["01", "Find.", "Browse active venues in your city with real-time court availability."],
  ["02", "Book.", "Pick consecutive slots and pay securely via Razorpay in seconds."],
  ["03", "Play.", "Flash your single-use QR code at the gate and step onto the turf."],
];

function Steps() {
  return (
    <section id="how-it-works" className="max-w-6xl mx-auto px-5 py-24 sm:py-32" data-testid="landing-how">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-white/10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">How it works</p>
          <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-tight mt-3 text-white">
            Less scrolling.<br />More playing.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-muted-foreground max-w-sm">
          Built for speed — go from discovering an open court to locking your match in under 30 seconds.
        </p>
      </Reveal>
      <div className="grid sm:grid-cols-3 gap-6 mt-12">
        {STEPS.map(([num, t, d], i) => (
          <Reveal key={t} delay={i * 100} className="surface p-7 sm:p-8 flex flex-col justify-between lift">
            <span className="font-mono text-xs text-primary tracking-[0.16em]">{num}</span>
            <div className="mt-10">
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-white">{t}</h3>
              <p className="text-sm sm:text-base text-muted-foreground mt-3 leading-relaxed">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SportTile({ name, img, line, testId }) {
  return (
    <Link to="/book" className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-card aspect-[4/5] sm:aspect-[4/3]" data-testid={testId}>
      <img src={img} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/25 to-transparent" />
      <div className="absolute left-0 right-0 bottom-0 p-7 sm:p-9 flex items-end justify-between gap-4">
        <div>
          <p className="font-display font-bold text-3xl sm:text-4xl text-white">{name}</p>
          <p className="text-sm text-white/70 mt-1">{line}</p>
        </div>
        <span className="w-10 h-10 rounded-full border border-white/25 bg-black/50 grid place-items-center text-white group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}

function Sports() {
  return (
    <section id="explore" className="max-w-6xl mx-auto px-5 pb-24 sm:pb-32" data-testid="landing-sports">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Sports on NXTPLAY</p>
          <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-tight mt-3 text-white">Pick your sport.</h2>
        </div>
        <p className="text-sm text-muted-foreground">More sports &amp; cities onboarding across India.</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-6">
        <Reveal><SportTile name="Box Cricket" img="/img/hero.jpg" line="Turf. Lights. Your squad." testId="landing-sport-cricket" /></Reveal>
        <Reveal delay={100}><SportTile name="Pickleball" img="/img/pickleball.jpg" line="Fast rallies, any evening." testId="landing-sport-pickleball" /></Reveal>
      </div>
    </section>
  );
}

function Owners() {
  return (
    <section className="border-t border-white/10 bg-[#070707]" data-testid="landing-owners">
      <Reveal className="max-w-4xl mx-auto px-5 py-24 sm:py-32 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">For Venue Owners Across India</p>
        <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-tight mt-4 text-white">
          Run your turf.<br />Keep every rupee.
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground mt-5 max-w-xl mx-auto leading-relaxed">
          Manage courts, dynamic pricing, walk-ins, and QR check-ins from one clean dashboard — with 0% booking commission.
        </p>
        <Link
          to="/contact?topic=owner"
          className="inline-flex items-center gap-2 mt-8 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-black transition-colors"
          data-testid="landing-owners-btn"
        >
          Partner with NXTPLAY <ArrowRight className="w-4 h-4" />
        </Link>
      </Reveal>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-5 py-20 sm:py-28" data-testid="landing-final-cta">
      <Reveal className="max-w-6xl mx-auto rounded-2xl border border-white/15 bg-card text-center px-6 py-16 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Ready to play?</p>
        <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-tight mt-3 text-white">Your slot is waiting.</h2>
        <div className="mt-8"><CtaPrimary testId="landing-final-book-btn" /></div>
      </Reveal>
    </section>
  );
}

export default function Landing() {
  return (
    <div className="overflow-hidden" data-testid="landing-page">
      <Hero />
      <Steps />
      <Sports />
      <Owners />
      <FinalCta />
    </div>
  );
}
