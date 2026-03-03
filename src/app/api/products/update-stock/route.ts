import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, newStock, name, price, image } = body;

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        // Agar body mein ye cheezein hain toh update karo, warna purani hi rehne do
        stock: newStock !== undefined ? newStock : undefined,
        name: name || undefined,
        price: price !== undefined ? price : undefined,
        image: image || undefined,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}