import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Phải dùng include để lấy kèm Ảnh và Danh mục thì trang chủ mới hiện được
    const sanPhams = await prisma.sanPham.findMany({
      include: {
        albumAnh: true, 
        danhMuc: true,
      },
      orderBy: { id: "desc" }
    });

    return NextResponse.json(sanPhams);
  } catch (error) {
    console.error("Lỗi lấy sản phẩm:", error);
    return NextResponse.json({ error: "Lỗi Server" }, { status: 500 });
  }
}