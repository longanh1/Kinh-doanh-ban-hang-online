import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST() {
  try {
    // 1. Dọn sạch dữ liệu cũ để tránh trùng lặp
    await prisma.product.deleteMany({});

    // 2. Danh sách sản phẩm chuẩn với đường dẫn ảnh nội bộ
    const sampleProducts = [
      {
        title: "Nhẫn Kim Cương Eternal",
        price: 45000000,
        image: "/images/products/nhan-1.jpg", // Ảnh trong thư mục public
        category: "Nhẫn",
        stock: 5,
        description: "Vàng trắng 18K cao cấp, thiết kế hiện đại.",
        featured: true
      },
      {
        title: "Dây Chuyền Pearl Luxury",
        price: 28000000,
        image: "/images/products/day-chuyen-1.jpg",
        category: "Dây chuyền",
        stock: 0, // Test thông báo hết hàng
        description: "Ngọc trai tự nhiên, khóa vàng tinh xảo.",
        featured: true
      }
    ];

    // 3. Dùng API để tạo hàng loạt (Batch Insert)
    const result = await prisma.product.createMany({
      data: sampleProducts
    });

    return NextResponse.json({ 
      message: `Đã khởi tạo thành công ${result.count} sản phẩm qua API!`,
      status: "Success" 
    });
  } catch (error) {
    return NextResponse.json({ error: "Lỗi khởi tạo API" }, { status: 500 });
  }
}