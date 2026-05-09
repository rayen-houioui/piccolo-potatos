// src/app/api/orders/route.ts
// REST API endpoints for order management
// POST /api/orders — submit a new order (public)
// GET /api/orders — fetch all orders (admin only)
// DELETE /api/orders?id=xxx — delete an order (admin only)

import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// POST — Submit a new customer order
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, command } = body;

    // Server-side validation
    if (!name?.trim()) {
      return NextResponse.json({ error: 'Le nom est requis' }, { status: 400 });
    }
    if (!phone?.trim()) {
      return NextResponse.json({ error: 'Le téléphone est requis' }, { status: 400 });
    }
    if (!command?.trim() || command.trim().length < 5) {
      return NextResponse.json({ error: 'La commande est trop courte' }, { status: 400 });
    }

    // Insert into Supabase
    const { data, error } = await supabaseAdmin
      .from('orders')
      .insert([
        {
          name: name.trim(),
          phone: phone.trim(),
          command: command.trim(),
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, order: data }, { status: 201 });
  } catch (err: unknown) {
    console.error('[POST /api/orders]', err);
    const message = err instanceof Error ? err.message : 'Erreur serveur';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// GET — Fetch all orders (for admin dashboard)
export async function GET(req: NextRequest) {
  // Verify admin password via header
  const adminKey = req.headers.get('x-admin-key');
  if (adminKey !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  try {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false }); // newest first

    if (error) throw error;

    return NextResponse.json({ orders: data });
  } catch (err: unknown) {
    console.error('[GET /api/orders]', err);
    const message = err instanceof Error ? err.message : 'Erreur serveur';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// DELETE — Remove an order by id
export async function DELETE(req: NextRequest) {
  const adminKey = req.headers.get('x-admin-key');
  if (adminKey !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID requis' }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from('orders').delete().eq('id', id);
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error('[DELETE /api/orders]', err);
    const message = err instanceof Error ? err.message : 'Erreur serveur';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
