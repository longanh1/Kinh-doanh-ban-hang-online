import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // 1. Tính tổng doanh thu (Chỉ đơn hàng THANH_CONG theo Schema của Khoa)
    const orders = await prisma.donHang.findMany({
      where: { trangThai: "THANH_CONG" },
      select: { tongTien: true }
    });
    
    const totalRevenue = orders.reduce((sum, order) => sum + (order.tongTien || 0), 0);

    // 2. Thống kê số lượng đơn hàng và người dùng
    const totalOrders = await prisma.donHang.count();
    const totalUsers = await prisma.nguoiDung.count({
      where: { vaiTro: "USER" } 
    });

    // 3. Tìm sản phẩm sắp cháy hàng (Phải lấy ID để Admin còn Update được)
    const lowStockProducts = await prisma.sanPham.findMany({
      where: { soLuongTon: { lt: 5 } },
      select: { 
        id: true,           // ✅ Bắt buộc phải có để Dashboard xử lý handleRestock
        tenSanPham: true, 
        soLuongTon: true 
      }
    });

    return NextResponse.json({
      totalRevenue,
      totalOrders,
      totalUsers,
      lowStockCount: lowStockProducts.length,
      lowStockProducts
    });
  } catch (error: any) {
    console.error("LỖI DASHBOARD API:", error.message);
    return NextResponse.json(
      { error: "Lỗi Dashboard: " + error.message }, 
      { status: 500 }
    );
  }
}