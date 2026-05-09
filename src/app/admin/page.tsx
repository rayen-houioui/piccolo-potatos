'use client';
// src/app/admin/page.tsx
// Admin dashboard — password-protected, shows all orders with stats, search, and delete

import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import PotatoMascot from '@/components/PotatoMascot';
import { format, isToday } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { Order } from '@/lib/supabase';

// ─── Login Screen ────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (pw: string) => void }) {
  const [pw, setPw] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    // Quick check via test fetch
    const res = await fetch('/api/orders', {
      headers: { 'x-admin-key': pw },
    });
    setLoading(false);
    if (res.ok) {
      onLogin(pw);
    } else {
      setError('Mot de passe incorrect');
    }
  };

  return (
    <div className="min-h-screen bg-emerald-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <PotatoMascot size={80} />
          <h1
            className="text-2xl font-black mt-3 text-cream"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Admin
          </h1>
          <p className="text-emerald-500 text-sm mt-1">Piccolo Potato's Dashboard</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-emerald-900/40 border border-emerald-800/30 rounded-2xl p-6 space-y-4"
        >
          <div>
            <label className="block text-xs uppercase tracking-widest text-emerald-400 mb-2 font-semibold">
              Mot de passe
            </label>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-emerald-950 border border-emerald-800/60 rounded-xl px-4 py-3 text-cream text-sm input-emerald focus:border-emerald-500 transition-all"
              autoFocus
            />
            {error && <p className="text-red-400 text-xs mt-2">⚠ {error}</p>}
          </div>

          <button
            type="submit"
            disabled={loading || !pw}
            className="w-full bg-emerald-700 hover:bg-emerald-600 text-cream font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 btn-press"
          >
            {loading ? 'Vérification…' : 'Se connecter →'}
          </button>
        </form>

        <p className="text-center mt-4">
          <a href="/" className="text-emerald-700 text-xs hover:text-emerald-500 transition-colors">
            ← Retour au site
          </a>
        </p>
      </div>
    </div>
  );
}

// ─── Delete Confirmation Modal ─────────────────────────────────────────────
function DeleteModal({
  order,
  onConfirm,
  onCancel,
}: {
  order: Order;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      />
      {/* Modal */}
      <div className="relative bg-emerald-900 border border-emerald-700/40 rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-slide-up">
        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-full bg-red-900/40 border border-red-700/40 flex items-center justify-center text-2xl mx-auto mb-3">
            🗑️
          </div>
          <h3
            className="text-lg font-bold text-cream mb-1"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Supprimer la commande?
          </h3>
          <p className="text-emerald-400 text-sm">
            Commande de{' '}
            <span className="text-cream font-medium">{order.name}</span>
          </p>
          <p className="text-emerald-600 text-xs mt-1 italic">
            "{order.command.slice(0, 60)}
            {order.command.length > 60 ? '…' : ''}"
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border border-emerald-700/40 text-emerald-300 text-sm hover:bg-emerald-800/40 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-red-700 hover:bg-red-600 text-white text-sm font-semibold transition-colors btn-press"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Order Card ────────────────────────────────────────────────────────────
function OrderCard({
  order,
  onDelete,
}: {
  order: Order;
  onDelete: (order: Order) => void;
}) {
  const date = new Date(order.created_at);
  const isNew = isToday(date);

  return (
    <div className="bg-emerald-900/30 border border-emerald-800/30 rounded-2xl p-4 hover:border-emerald-700/50 transition-all group">
      <div className="flex items-start justify-between gap-3">
        {/* Left: info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span
              className="text-cream font-semibold text-sm"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {order.name}
            </span>
            {isNew && (
              <span className="bg-emerald-700/60 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Nouveau
              </span>
            )}
          </div>

          <a
            href={`tel:${order.phone}`}
            className="text-cheese-400 text-sm font-medium hover:text-cheese-300 transition-colors flex items-center gap-1.5 mb-3"
          >
            📞 {order.phone}
          </a>

          <div className="bg-emerald-950/60 rounded-xl p-3 mb-3">
            <p className="text-emerald-200 text-sm leading-relaxed whitespace-pre-wrap break-words">
              {order.command}
            </p>
          </div>

          <p className="text-emerald-700 text-xs">
            {format(date, "d MMMM yyyy 'à' HH:mm", { locale: fr })}
          </p>
        </div>

        {/* Right: delete button */}
        <button
          onClick={() => onDelete(order)}
          className="shrink-0 w-9 h-9 rounded-xl bg-red-900/20 border border-red-800/30 text-red-400 hover:bg-red-800/40 hover:text-red-300 transition-all flex items-center justify-center opacity-60 group-hover:opacity-100"
          title="Supprimer"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4h6v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ─── Dashboard Main ────────────────────────────────────────────────────────
function Dashboard({ adminKey }: { adminKey: string }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Order | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch all orders
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        headers: { 'x-admin-key': adminKey },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOrders(data.orders);
    } catch {
      toast.error('Erreur de chargement des commandes');
    } finally {
      setLoading(false);
    }
  }, [adminKey]);

  useEffect(() => {
    fetchOrders();
    // Auto-refresh every 60 seconds
    const interval = setInterval(fetchOrders, 60000);
    return () => clearInterval(interval);
  }, [fetchOrders]);

  // Delete handler
  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/orders?id=${deleteTarget.id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey },
      });
      if (!res.ok) throw new Error();
      setOrders((prev) => prev.filter((o) => o.id !== deleteTarget.id));
      toast.success(`Commande de ${deleteTarget.name} supprimée`);
    } catch {
      toast.error('Erreur lors de la suppression');
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  // Stats
  const todayOrders = orders.filter((o) => isToday(new Date(o.created_at)));

  // Filtered orders by search
  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    return (
      o.name.toLowerCase().includes(q) ||
      o.phone.includes(q) ||
      o.command.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-emerald-950">
      {/* Delete modal */}
      {deleteTarget && (
        <DeleteModal
          order={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => !deleting && setDeleteTarget(null)}
        />
      )}

      {/* Header */}
      <header className="border-b border-emerald-900/60 bg-emerald-950/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <PotatoMascot size={40} />
            <div>
              <h1
                className="text-lg font-black text-cream leading-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Piccolo Potato's
              </h1>
              <p className="text-emerald-600 text-xs">Admin Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchOrders}
              disabled={loading}
              className="text-emerald-500 hover:text-emerald-300 transition-colors p-2 rounded-lg hover:bg-emerald-900/50"
              title="Actualiser"
            >
              <svg
                className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
              </svg>
            </button>
            <a
              href="/"
              className="text-xs text-emerald-600 hover:text-emerald-400 transition-colors"
            >
              ← Site
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[
            {
              icon: '📋',
              value: orders.length,
              label: 'Total commandes',
              color: 'text-cheese-400',
            },
            {
              icon: '📅',
              value: todayOrders.length,
              label: "Aujourd'hui",
              color: 'text-emerald-400',
            },
            {
              icon: '⏳',
              value: orders.length,
              label: 'En attente',
              color: 'text-potato-400',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-emerald-900/30 border border-emerald-800/30 rounded-2xl p-4 text-center"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className={`text-3xl font-black ${stat.color} leading-none mb-1`}>
                {stat.value}
              </div>
              <div className="text-emerald-600 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Search bar */}
        <div className="mb-6 relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom, téléphone, commande…"
            className="w-full bg-emerald-900/30 border border-emerald-800/30 rounded-xl pl-10 pr-4 py-3 text-cream text-sm placeholder-emerald-700 input-emerald focus:border-emerald-600 transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-600 hover:text-emerald-400"
            >
              ✕
            </button>
          )}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-emerald-600 text-sm">
            {search ? (
              <>
                <span className="text-cream font-medium">{filtered.length}</span> résultat
                {filtered.length !== 1 ? 's' : ''} pour "{search}"
              </>
            ) : (
              <>
                <span className="text-cream font-medium">{orders.length}</span> commande
                {orders.length !== 1 ? 's' : ''}
              </>
            )}
          </p>
          {search && filtered.length !== orders.length && (
            <span className="text-xs text-emerald-700">sur {orders.length} au total</span>
          )}
        </div>

        {/* Orders list */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <svg className="animate-spin h-8 w-8 text-emerald-500" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <p className="text-emerald-600 text-sm">Chargement des commandes…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🥔</div>
            <p className="text-emerald-500 text-lg font-medium">
              {search ? 'Aucun résultat trouvé' : 'Aucune commande pour le moment'}
            </p>
            <p className="text-emerald-700 text-sm mt-1">
              {search ? 'Essayez un autre terme' : 'Les nouvelles commandes apparaîtront ici'}
            </p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// ─── Page Component ────────────────────────────────────────────────────────
export default function AdminPage() {
  const [adminKey, setAdminKey] = useState<string | null>(null);

  // Persist session in sessionStorage (cleared on tab close)
  useEffect(() => {
    const saved = sessionStorage.getItem('piccolo_admin_key');
    if (saved) setAdminKey(saved);
  }, []);

  const handleLogin = (pw: string) => {
    sessionStorage.setItem('piccolo_admin_key', pw);
    setAdminKey(pw);
  };

  if (!adminKey) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <Dashboard adminKey={adminKey} />;
}
