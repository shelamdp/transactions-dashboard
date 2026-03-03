import { NextResponse } from "next/server";
import transactionsData from "@/data/transactions.json";

export async function GET() {
  // Simulate a slight network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return NextResponse.json(transactionsData);
}
