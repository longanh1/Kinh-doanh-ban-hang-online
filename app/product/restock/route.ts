import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request) {
  try {
    const { id, quantity } = await req.json();

    const updatedProduct = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        stock: { increment: Number(quantity) } // Cộng dồn vào kho hiện tại
      }
    });

    return NextResponse.json({ message: "Nhập hàng thành công!", stock: updatedProduct.stock });
  } catch (error) {
    return NextResponse.json({ error: "Lỗi nhập kho" }, { status: 500 });
  }
}