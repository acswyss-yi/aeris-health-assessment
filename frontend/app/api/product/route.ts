import { NextResponse } from "next/server";
import { MOCK_PRODUCT } from "@/data/product";

export async function GET() {
  await new Promise((r) => setTimeout(r, 300)); // simulate network latency
  return NextResponse.json(MOCK_PRODUCT);
}
