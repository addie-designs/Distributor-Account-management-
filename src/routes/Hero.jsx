import React from "react";
import { Link } from "react-router-dom";
import BrewpizeLogo from "../assets/BrewpizeLogo.png";
import {
  MdOutlineInventory,
  MdOutlinePointOfSale,
  MdPlayCircleOutline,
  MdAlternateEmail,
} from "react-icons/md";
import { TbReceiptTax } from "react-icons/tb";
import { FaCheck, FaQuoteLeft, FaGlobe } from "react-icons/fa";

// Faint wave pattern for the green hero background (like the poster texture)
const waveSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><g fill='none' stroke='white' stroke-opacity='0.08' stroke-width='2'><path d='M0 40 Q40 0 80 40 T160 40'/><path d='M0 100 Q40 60 80 100 T160 100'/><circle cx='120' cy='130' r='18'/><circle cx='120' cy='130' r='10'/></g></svg>`;
const wavePattern = `url("data:image/svg+xml,${encodeURIComponent(waveSvg)}")`;

const features = [
  {
    icon: <MdOutlineInventory />,
    title: "Inventory Tracking",
    text: "Real-time stock levels and batch tracking across warehouses. Know exactly what's in stock, what's aging, and what's ready for dispatch.",
  },
  {
    icon: <MdOutlinePointOfSale />,
    title: "Sales Management",
    text: "CRM tailored for bars and restaurants. Track wholesale accounts, manage recurring orders, and drive growth with data-driven sales insights.",
  },
  {
    icon: <TbReceiptTax />,
    title: "Tax Reporting",
    text: "Automated filings and industry-specific compliance reports. Save 20+ hours a month on manual paperwork and error-checking.",
  },
];

const benefits = [
  {
    title: "Reduce errors by 80%",
    text: "Automated syncing between sales, inventory, and accounting ensures one source of truth.",
  },
  {
    title: "Real-time batch costing",
    text: "See your margins on every crate sold, considering labor, raw materials, and overhead.",
  },
  {
    title: "Instant compliance",
    text: "Generate quarterly reports in seconds instead of days. Stress-free audit preparation.",
  },
];

const socials = [
  { icon: <FaGlobe />, label: "Website", href: "#" },
  { icon: <MdAlternateEmail />, label: "Email", href: "mailto:hello@brewpize.com" },
];

const footerLinks = {
  Product: ["Inventory", "Sales CRM", "Tax Reporting", "Integrations"],
  Company: ["About Us", "Careers", "Blog", "Press Kit"],
  Resources: ["Help Center", "Case Studies", "API Docs", "Tax Guides"],
  Legal: ["Privacy", "Terms", "Security"],
};

// Simple green bottle drawn in SVG
function Bottle({ className = "" }) {
  return (
    <svg viewBox="0 0 80 260" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bp-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#0f5a2a" />
          <stop offset="0.35" stopColor="#2fa353" />
          <stop offset="0.6" stopColor="#1b7a3c" />
          <stop offset="1" stopColor="#0a3f1d" />
        </linearGradient>
      </defs>
      <rect x="31" y="4" width="18" height="9" rx="2" fill="#d7a62a" />
      <path
        d="M33 12 h14 v52 c0 18 22 28 22 62 v112 c0 9 -6 14 -14 14 H25 c-8 0 -14 -5 -14 -14 V126 c0 -34 22 -44 22 -62 Z"
        fill="url(#bp-glass)"
      />
      <rect x="11" y="150" width="58" height="62" fill="#f4f1e6" />
      <rect x="11" y="150" width="58" height="8" fill="#0d6b2d" />
      <text
        x="40"
        y="186"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="#0d6b2d"
        fontFamily="Arial, sans-serif"
      >
        BREWPIZE
      </text>
      <text
        x="40"
        y="201"
        textAnchor="middle"
        fontSize="6"
        fill="#555"
        fontFamily="Arial, sans-serif"
      >
        PREMIUM LAGER
      </text>
      <path
        d="M20 130 v100"
        stroke="white"
        strokeOpacity="0.35"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Hero() {
  return (
    <div className="pt-[70px] bg-green-800 text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden">
      {/* ============ POSTER-STYLE HERO: green top ============ */}
      <section
        className="relative bg-green-800 text-white"
        style={{ backgroundImage: wavePattern }}
      >
        <div className="max-w-[1100px] mx-auto px-6 pt-12 md:pt-16 text-center flex flex-col items-center">
          {/* Kicker + headline */}
          <span className="text-sm md:text-xl font-extrabold tracking-[0.35em] uppercase">
            Built for modern distribution
          </span>
          <h1 className="mt-3 text-6xl sm:text-7xl md:text-9xl font-black uppercase leading-[0.95] tracking-tight">
            Smart
            <br />
            Accounting
          </h1>
          <p className="mt-4 text-sm md:text-lg font-bold uppercase tracking-widest text-white/90">
            For brewery distributors
          </p>
        </div>

        {/* Bottles straddling the green / white split */}
        <div className="relative z-10 -mb-24 md:-mb-36 pt-10 flex justify-center">
          <div className="relative w-fit">
            <div className="flex items-end justify-center gap-1 md:gap-2">
              <Bottle className="w-24 sm:w-32 md:w-44 drop-shadow-2xl" />
              <Bottle className="w-24 sm:w-32 md:w-44 drop-shadow-2xl" />
              <Bottle className="w-24 sm:w-32 md:w-44 drop-shadow-2xl" />
            </div>
            <div className="absolute -bottom-2 inset-x-4 h-4 bg-black/25 blur-md rounded-full"></div>

            {/* Floating badge */}
            <div className="absolute -right-4 sm:-right-10 md:-right-24 bottom-10 md:bottom-16 -rotate-6 bg-white border-2 border-green-700 rounded-2xl px-4 py-2 shadow-xl text-green-800 text-center">
              <div className="text-xl md:text-3xl font-black leading-none">
                200+
              </div>
              <div className="text-[10px] md:text-xs font-extrabold uppercase tracking-wider">
                Distributors
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ White bottom half ============ */}
      <section className="relative bg-white dark:bg-slate-900 pt-32 md:pt-48 pb-16 text-center">
        <div className="max-w-[800px] mx-auto px-6 flex flex-col items-center gap-6">
          <p className="text-xs md:text-sm font-bold italic uppercase tracking-wide text-slate-700 dark:text-slate-300">
            “ No great distribution ever scaled on guesswork ”
          </p>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-green-700 dark:text-green-400">
            Every crate counted
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-[560px]">
            Streamline your inventory, automate tax reporting, and grow your
            distribution network with the industry's leading financial
            platform.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <Link
              to="/signup"
              className="inline-block bg-green-700 hover:bg-green-800 text-white text-base font-bold px-8 py-4 rounded-xl shadow-lg transition-all"
            >
              Get Started Free
            </Link>
            <a
              href="mailto:hello@brewpize.com?subject=Brewpize%20demo%20request"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 border-2 border-green-700 text-green-700 dark:text-green-400 text-base font-bold px-8 py-4 rounded-xl hover:bg-green-50 dark:hover:bg-slate-700 transition-all"
            >
              <MdPlayCircleOutline className="text-2xl" />
              Request a Demo
            </a>
          </div>
        </div>

        {/* Poster-style contact strip */}
        <p className="mt-14 text-[11px] md:text-xs font-bold uppercase tracking-widest text-green-800 dark:text-green-400">
          Get in touch &nbsp;·&nbsp; hello@brewpize.com
        </p>
      </section>

      {/* ============ Social proof ============ */}
      <section className="bg-green-50 dark:bg-slate-900/50 py-10 border-y border-green-100 dark:border-slate-800">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-center text-sm font-bold text-green-800/70 dark:text-slate-500 uppercase tracking-widest mb-8">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale text-slate-900 dark:text-white">
            <span className="text-2xl font-black">HOPFLOW</span>
            <span className="text-2xl font-black">BARREL &amp; CO.</span>
            <span className="text-2xl font-black">MALTWORKS</span>
            <span className="text-2xl font-black">CRAFTLOGIC</span>
          </div>
        </div>
      </section>

      {/* ============ Feature grid ============ */}
      <section id="features" className="scroll-mt-[70px] bg-white dark:bg-slate-900">
        <div className="max-w-[1200px] mx-auto px-6 py-24">
          <div className="flex flex-col gap-4 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              Everything your business needs to scale
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Purpose-built tools designed to solve the specific financial
              hurdles of beverage distribution.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-green-600/30 transition-all group"
              >
                <div className="w-12 h-12 text-2xl bg-green-600/10 text-green-700 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-700 group-hover:text-white transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Benefits (dark green) ============ */}
      <section id="benefits" className="scroll-mt-[70px] bg-green-950 text-white py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <h2 className="text-4xl font-black leading-tight">
                Eliminate manual entry. <br />
                <span className="text-green-400">Gain total visibility.</span>
              </h2>
              <div className="space-y-6">
                {benefits.map((b) => (
                  <div key={b.title} className="flex gap-4">
                    <div className="shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                      <FaCheck className="text-white text-[11px]" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{b.title}</h4>
                      <p className="text-green-100/70">{b.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard mock */}
            <div className="relative">
              <div className="bg-green-900/60 border border-green-700 rounded-2xl p-6 shadow-2xl">
                <div className="flex justify-between mb-6 text-xs font-bold uppercase text-green-300">
                  <span>Weekly sales</span>
                  <span>↑ 12%</span>
                </div>
                <div className="flex items-end gap-3 h-48">
                  {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-green-500/80 rounded-t-md"
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 text-[10px] uppercase text-green-300">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                    <span key={d} className="flex-1 text-center">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-green-600 p-6 rounded-xl shadow-xl hidden md:block">
                <div className="text-xs font-bold uppercase mb-1 text-white/70">
                  Monthly Savings
                </div>
                <div className="text-3xl font-black">$2,400+</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Testimonial ============ */}
      <section id="testimonials" className="scroll-mt-[70px] bg-white dark:bg-slate-900 py-24">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-8">
            <FaQuoteLeft className="text-5xl text-green-700" />
            <p className="text-2xl md:text-3xl font-medium leading-relaxed italic">
              "Brewpize completely transformed how we handle our distribution.
              We've scaled from 10 to 80 accounts without adding a single
              administrative person."
            </p>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-green-700 border-2 border-green-300 flex items-center justify-center text-white text-xl font-black">
                AA
              </div>
              <div>
                <div className="font-bold text-lg">Akinjeji Adeola</div>
                <div className="text-slate-500 text-sm">
                  Founder, Isaac Ayewa &amp; Sons Brewing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Bottom CTA ============ */}
      <section id="contact" className="scroll-mt-[70px] bg-white dark:bg-slate-900">
        <div className="max-w-[1200px] mx-auto px-6 py-16 mb-24">
          <div
            className="bg-green-700 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden"
            style={{ backgroundImage: wavePattern }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            <div className="relative z-10 flex flex-col items-center gap-8">
              <h2 className="text-4xl md:text-5xl font-black uppercase">
                Ready for better books?
              </h2>
              <p className="text-white/80 max-w-xl text-lg">
                Join hundreds of distributors using Brewpize to automate their
                finances and focus on growth.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/signup"
                  className="inline-block bg-white text-green-700 text-base font-bold px-10 py-4 rounded-xl shadow-xl hover:bg-green-50 transition-all"
                >
                  Start Your 14-Day Free Trial
                </Link>
                <a
                  href="mailto:hello@brewpize.com?subject=Talk%20to%20sales"
                  className="inline-block border border-white/40 text-white text-base font-bold px-10 py-4 rounded-xl hover:bg-white/10 transition-all"
                >
                  Talk to Sales
                </a>
              </div>
              <p className="text-xs font-medium text-white/60">
                No credit card required. Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Footer ============ */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-full overflow-hidden bg-white border border-slate-200 flex items-center justify-center">
                  <img
                    src={BrewpizeLogo}
                    alt="Brewpize logo"
                    className="w-full h-full object-contain"
                  />
                </span>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Brewpize
                </h2>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-6">
                The comprehensive financial engine for beverage distributors.
                From warehouse to counter.
              </p>
              <div className="flex gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg hover:bg-green-600/10 hover:text-green-700 transition-all"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
                  {heading}
                </h4>
                <ul className="space-y-4 text-sm text-slate-500">
                  {links.map((l) => (
                    <li key={l}>
                      <a className="hover:text-green-700" href="#">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
            <p>© {new Date().getFullYear()} Brewpize Inc. All rights reserved.</p>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              System Status: Operational
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Hero;