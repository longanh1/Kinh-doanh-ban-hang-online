import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    // Lấy từ khóa search từ URL (ví dụ: /api/products?search=nhẫn)
    const { searchParams } = new URL(req.url);
    const searchTerm = searchParams.get("search") || "";

    const products = await prisma.product.findMany({
      where: {
        OR: [
          { title: { contains: searchTerm } }, // Tìm theo tên
          { description: { contains: searchTerm } } // Tìm trong mô tả
        ]
      },
      orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Lỗi kết nối MySQL" }, { status: 500 });
  }
}


// 2. THÊM SẢN PHẨM MỚI (POST) - Dùng cho trang Admin sau này
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newProduct = await prisma.product.create({
      data: {
        title: body.title,
        price: Number(body.price),
        image: body.image,
        description: body.description || ""
      }
    });
    return NextResponse.json(newProduct);
  } catch (error) {
    console.error("Lỗi MySQL POST:", error);
    return NextResponse.json({ error: "Lỗi khi lưu sản phẩm" }, { status: 500 });
  }
}