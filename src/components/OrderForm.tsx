'use client';
// src/components/OrderForm.tsx
// Customer-facing order submission form with validation, loading state, and success message

import { useState } from 'react';
import toast from 'react-hot-toast';

export default function OrderForm() {
  const [form, setForm] = useState({ name: '', phone: '', command: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  // Simple client-side validation
  const validate = () => {
    const newErrors: Partial<typeof form> = {};
    if (!form.name.trim()) newErrors.name = 'Votre nom est requis';
    if (!form.phone.trim()) newErrors.phone = 'Votre numéro est requis';
    else if (!/^[0-9+\s\-]{7,15}$/.test(form.phone.trim()))
      newErrors.phone = 'Numéro invalide';
    if (!form.command.trim()) newErrors.command = 'Décrivez votre commande';
    else if (form.command.trim().length < 5)
      newErrors.command = 'Commande trop courte';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur serveur');

      setSubmitted(true);
      toast.success('Commande envoyée! On vous contacte bientôt 🥔');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erreur inconnue';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // Success state
  if (submitted) {
    return (
      <div className="text-center py-10 fade-in-up">
        {/* Animated checkmark */}
        <div className="flex justify-center mb-6">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-full bg-emerald-700 opacity-20 animate-ping" />
            <div className="relative w-24 h-24 rounded-full bg-emerald-900 border-2 border-emerald-500 flex items-center justify-center">
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                <path
                  d="M8 22 L18 32 L36 12"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="checkmark-path"
                />
              </svg>
            </div>
          </div>
        </div>

        <h3
          className="font-display text-2xl font-bold text-cheese-400 mb-2"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Commande reçue! 🎉
        </h3>
        <p className="text-emerald-300 mb-1">
          Merci <span className="text-cream font-semibold">{form.name}</span>!
        </p>
        <p className="text-emerald-400 text-sm mb-6">
          On va vous appeler sur{' '}
          <span className="text-cheese-400 font-medium">{form.phone}</span> pour confirmer.
        </p>
        <p className="text-xs text-emerald-600 mb-6 italic">شكرًا — نتصلوا بيك قريب 🥔</p>

        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ name: '', phone: '', command: '' });
          }}
          className="text-emerald-400 text-sm underline underline-offset-4 hover:text-emerald-300 transition-colors"
        >
          Passer une autre commande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name field */}
      <div className="fade-in-up fade-in-up-delay-1">
        <label className="block text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">
          Nom complet
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => {
            setForm({ ...form, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: undefined });
          }}
          placeholder="Votre prénom et nom…"
          className={`w-full bg-emerald-950/80 border rounded-xl px-4 py-3.5 text-cream placeholder-emerald-700 text-sm transition-all input-emerald
            ${errors.name ? 'border-red-500/60' : 'border-emerald-800/60 hover:border-emerald-700 focus:border-emerald-500'}`}
        />
        {errors.name && (
          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
            <span>⚠</span> {errors.name}
          </p>
        )}
      </div>

      {/* Phone field */}
      <div className="fade-in-up fade-in-up-delay-2">
        <label className="block text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">
          Numéro de téléphone
        </label>
        <input
          type="tel"
          value={form.phone}
          onChange={(e) => {
            setForm({ ...form, phone: e.target.value });
            if (errors.phone) setErrors({ ...errors, phone: undefined });
          }}
          placeholder="Ex: +216 XX XXX XXX"
          className={`w-full bg-emerald-950/80 border rounded-xl px-4 py-3.5 text-cream placeholder-emerald-700 text-sm transition-all input-emerald
            ${errors.phone ? 'border-red-500/60' : 'border-emerald-800/60 hover:border-emerald-700 focus:border-emerald-500'}`}
        />
        {errors.phone && (
          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
            <span>⚠</span> {errors.phone}
          </p>
        )}
      </div>

      {/* Order textarea */}
      <div className="fade-in-up fade-in-up-delay-3">
        <label className="block text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">
          Votre commande
        </label>
        <textarea
          value={form.command}
          onChange={(e) => {
            setForm({ ...form, command: e.target.value });
            if (errors.command) setErrors({ ...errors, command: undefined });
          }}
          placeholder="Ex: 1 Kumpir fromage + maïs + olives, extra sauce…&#10;وصف ما تحبه بالعربية أيضاً 🧀"
          rows={4}
          className={`w-full bg-emerald-950/80 border rounded-xl px-4 py-3.5 text-cream placeholder-emerald-700 text-sm transition-all input-emerald resize-none
            ${errors.command ? 'border-red-500/60' : 'border-emerald-800/60 hover:border-emerald-700 focus:border-emerald-500'}`}
        />
        <div className="flex justify-between items-center mt-1.5">
          {errors.command ? (
            <p className="text-red-400 text-xs flex items-center gap-1">
              <span>⚠</span> {errors.command}
            </p>
          ) : (
            <span />
          )}
          <span className="text-emerald-700 text-xs">{form.command.length} car.</span>
        </div>
      </div>

      {/* Submit button */}
      <div className="fade-in-up fade-in-up-delay-4 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full relative overflow-hidden bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-cream font-semibold py-4 rounded-xl transition-all duration-300 btn-press disabled:opacity-60 disabled:cursor-not-allowed group"
          style={{ fontSize: '15px', letterSpacing: '0.02em' }}
        >
          {/* Shimmer on hover */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          
          {loading ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Envoi en cours…
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <span>🥔</span>
              Commander maintenant
              <span>→</span>
            </span>
          )}
        </button>

        <p className="text-center text-emerald-700 text-xs mt-3">
          On vous confirme par téléphone · نتصلوا بيك للتأكيد
        </p>
      </div>
    </form>
  );
}
