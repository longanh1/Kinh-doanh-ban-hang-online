import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Nên dùng file prisma dùng chung để tránh tạo quá nhiều kết nối

// 1. LẤY DANH SÁCH SẢN PHẨM (Có kèm lọc theo từ khóa Search)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const searchTerm = searchParams.get("search") || "";

    // ✅ FIX: Đổi từ product -> sanPham và các trường tương ứng
    const products = await prisma.sanPham.findMany({
      where: {
        OR: [
          { tenSanPham: { contains: searchTerm } },
          { moTa: { contains: searchTerm } }
        ]
      },
      include: {
        danhMuc: true // Lấy thêm thông tin danh mục cho xịn
      },
      orderBy: { id: 'desc' } 
    });
    
    return NextResponse.json(products);
  } catch (error: any) {
    console.error("Lỗi GET:", error.message);
    return NextResponse.json({ error: "Lỗi kết nối MySQL rồi Khoa ơi!" }, { status: 500 });
  }
}

// 2. THÊM SẢN PHẨM MỚI (Dành cho Admin)
export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ✅ FIX: Khớp hoàn toàn với Schema tiếng Việt của Khoa
    const newProduct = await prisma.sanPham.create({
      data: {
        tenSanPham: body.tenSanPham || body.title, // Hỗ trợ cả 2 tên biến cho chắc
        giaBan: parseFloat(body.giaBan || body.price),
        hinhAnh: body.hinhAnh || body.image,
        moTa: body.moTa || body.description || "",
        soLuongTon: Number(body.soLuongTon || body.stock) || 0,
        danhMucId: Number(body.danhMucId) || 1, // Bắt buộc phải có ID danh mục (Khóa ngoại)
      }
    });

    return NextResponse.json(newProduct);
  } catch (error: any) {
    console.error("Lỗi MySQL POST:", error.message);
    return NextResponse.json({ 
      error: "Lỗi: Khoa hãy kiểm tra xem DanhMucId đã tồn tại trong MySQL chưa nhé!" 
    }, { status: 500 });
  }
}