// src/app/page.tsx
// Public-facing customer order page — the main entrypoint for Piccolo Potato's

import PotatoMascot from '@/components/PotatoMascot';
import OrderForm from '@/components/OrderForm';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-[#033a28] to-emerald-950 noise-overlay relative">
      
      {/* Decorative background circles */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-potato-700/10 rounded-full blur-3xl pointer-events-none" />

      {/* Stripe pattern top bar */}
      <div className="stripe-bg h-2 w-full" />

      {/* Tunisian flag accent */}
      <div className="tunisian-accent w-24 mx-auto mt-0" />

      <main className="relative z-10 max-w-lg mx-auto px-4 py-10 pb-20">

        {/* Hero Section */}
        <div className="text-center mb-10">
          
          {/* Mascot */}
          <div className="flex justify-center mb-4">
            <PotatoMascot size={130} />
          </div>

          {/* Brand name */}
          <h1
            className="text-5xl font-black leading-none mb-1 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-[#e8112d]">Piccolo</span>{' '}
            <span className="text-shimmer">Potato's</span>
          </h1>

          {/* Tagline French */}
          <p className="text-emerald-300 text-sm font-medium mt-3 tracking-wide">
            Kumpir fait avec passion 🧀
          </p>

          {/* Tagline Arabic */}
          <p className="text-emerald-600 text-xs mt-1 italic" dir="rtl">
            بطاطس مشوية مع الشغف — حمام الأنف
          </p>

          {/* Location badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-900/50 border border-emerald-800/60 rounded-full px-4 py-1.5 mt-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-300 font-medium">Hammam Lif · Ouvert maintenant</span>
          </div>
        </div>

        {/* Menu highlight pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 fade-in-up">
          {[
            { emoji: '🥔', label: 'Kumpir Classic' },
            { emoji: '🧀', label: 'Extra Fromage' },
            { emoji: '🌽', label: 'Maïs & Légumes' },
            { emoji: '🫒', label: 'Olives & Sauces' },
          ].map((item) => (
            <span
              key={item.label}
              className="bg-emerald-900/60 border border-emerald-800/40 text-emerald-200 text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:border-cheese-500/40 hover:bg-emerald-800/60 transition-colors cursor-default"
            >
              {item.emoji} {item.label}
            </span>
          ))}
        </div>

        {/* Order card */}
        <div className="bg-gradient-to-b from-emerald-900/40 to-emerald-950/60 border border-emerald-800/30 rounded-3xl p-6 md:p-8 backdrop-blur-sm card-glow shadow-2xl">
          
          {/* Card header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-cheese-500/20 border border-cheese-500/30 flex items-center justify-center text-lg">
              📋
            </div>
            <div>
              <h2
                className="text-lg font-bold text-cream"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Passer une commande
              </h2>
              <p className="text-xs text-emerald-500">آمر الآن — نوصلولك</p>
            </div>
          </div>

          {/* Divider with cheese color */}
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-700/40 to-transparent mb-6" />

          <OrderForm />
        </div>

        {/* Social proof / community section */}
        <div className="mt-8 grid grid-cols-3 gap-3 text-center">
          {[
            { icon: '🏆', value: '500+', label: 'Commandes' },
            { icon: '⚽', value: 'CSHL', label: 'Communauté' },
            { icon: '❤️', value: '100%', label: 'Passion' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-emerald-900/30 border border-emerald-800/20 rounded-2xl p-3 hover:border-emerald-700/40 transition-colors"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-cheese-400 font-bold text-lg leading-none">{stat.value}</div>
              <div className="text-emerald-600 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <div className="tunisian-accent w-16 mx-auto mb-4 opacity-40" />
          <p className="text-emerald-800 text-xs">
            © 2024 Piccolo Potato's — Hammam Lif, Tunisie 🇹🇳
          </p>
          <a
            href="/admin"
            className="text-emerald-900 text-xs mt-1 inline-block hover:text-emerald-700 transition-colors"
          >
            · · ·
          </a>
        </div>
      </main>
    </div>
  );
}
