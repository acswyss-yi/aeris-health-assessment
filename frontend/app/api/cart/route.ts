import { NextRequest, NextResponse } from "next/server";
import { CartItem } from "@/types/product";

// In-memory cart (resets on server restart — sufficient for a demo)
const cart: CartItem[] = [];

export async function GET() {
  await new Promise((r) => setTimeout(r, 150));
  return NextResponse.json({ items: cart, total: cart.reduce((s, i) => s + i.quantity, 0) });
}

export async function POST(req: NextRequest) {
  await new Promise((r) => setTimeout(r, 300));

  const body: CartItem = await req.json();

  const existing = cart.find((i) => i.skuId === body.skuId);
  if (existing) {
    existing.quantity += body.quantity;
  } else {
    cart.push({ ...body });
  }

  const total = cart.reduce((s, i) => s + i.quantity, 0);
  return NextResponse.json({ success: true, cartTotal: total });
}
