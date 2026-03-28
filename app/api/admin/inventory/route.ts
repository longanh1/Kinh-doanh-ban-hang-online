import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // 1. Lấy danh sách sản phẩm sắp hết hàng (Dưới 5 cái)
    const lowStock = await prisma.sanPham.findMany({
      where: { soLuongTon: { lt: 5 } },
      include: { danhMuc: true }
    });

    // 2. Thống kê tổng giá trị kho hàng
    const totalStockValue = await prisma.sanPham.aggregate({
      _sum: { giaBan: true },
      _count: { id: true }
    });

    return NextResponse.json({
      alert: lowStock.length > 0 ? `Khoa ơi! Có ${lowStock.length} món sắp hết hàng kìa!` : "Kho vẫn đầy ắp!",
      lowStockProducts: lowStock,
      summary: totalStockValue
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 3. API NHẬP HÀNG (Dành cho Khoa khi nhập thêm từ nhà sản xuất)
export async function POST(req: Request) {
  const { sanPhamId, soLuongNhap, lyDo } = await req.json();

  try {
    const result = await prisma.$transaction([
      // Tạo nhật ký nhập kho
      prisma.nhatKyKhoHang.create({
        data: {
          sanPhamId: Number(sanPhamId),
          soLuongThayDoi: Number(soLuongNhap),
          loaiGiaoDich: "NHAP",
          lyDo: lyDo || "Nhập hàng từ nhà cung cấp"
        }
      }),
      // Cập nhật số lượng tồn thực tế
      prisma.sanPham.update({
        where: { id: Number(sanPhamId) },
        data: { soLuongTon: { increment: Number(soLuongNhap) } }
      })
    ]);

    return NextResponse.json({ message: "Nhập hàng thành công, kho đã tăng số!" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}