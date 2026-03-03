import { prisma } from "@/lib/prisma"; // Prisma import karna zaroori hai
import { NextResponse } from "next/server"; // NextResponse import karna zaroori hai

// 1. GET: Sab products dikhane ke liye
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }
}

// 2. POST: Naya product save karne ke liye
export async function POST(req: Request) {
  try {
    const { name, price, stock, image } = await req.json();
    const newProduct = await prisma.product.create({
      data: { 
        name, 
        price, 
        stock, 
        image: image || "" 
      },
    });
    return NextResponse.json(newProduct);
  } catch (error) {
    return NextResponse.json({ error: "Save failed" }, { status: 500 });
  }
}

// 3. DELETE: Product khatam karne ke liye
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}