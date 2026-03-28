import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; 
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function POST(req: Request) {
  // ✅ FIX 1: Dùng session.user thay vì session.hoTen (Chuẩn NextAuth)
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Vui lòng đăng nhập để sở hữu Sản Phẩm!" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { address, soDienThoai, paymentMethod, cartItems, totalAmount } = body;

    if (!address || !soDienThoai || !cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "Thiếu thông tin hoặc giỏ hàng trống!" }, { status: 400 });
    }

    // ✅ FIX 2: Đổi tên biến từ 'hoTen' thành 'userData' để tránh trùng với trường dữ liệu
    const userData = await prisma.nguoiDung.findUnique({
      where: { email: session.user.email }
    });

    if (!userData) {
      return NextResponse.json({ error: "Tài khoản không tồn tại trên hệ thống!" }, { status: 404 });
    }

    // --- THỰC THI TRANSACTION ---
    const newOrder = await prisma.$transaction(async (tx) => {
      
      // 2. KIỂM TRA TỒN KHO
      for (const item of cartItems) {
        const currentProduct = await tx.sanPham.findUnique({
          where: { id: Number(item.id) },
          select: { tenSanPham: true, soLuongTon: true }
        });

        if (!currentProduct || currentProduct.soLuongTon < Number(item.quantity)) {
          throw new Error(`Sản phẩm "${currentProduct?.tenSanPham || 'không xác định'}" chỉ còn ${currentProduct?.soLuongTon} món, không đủ cung cấp!`);
        }
      }

      // 3. TẠO ĐƠN HÀNG
      // 3. TẠO ĐƠN HÀNG (Fix lỗi Schema & Kiểu dữ liệu)
      const order = await tx.donHang.create({
        data: {
          nguoiDungId: userData.id,
          tongTien: parseFloat(totalAmount.toString()), // Đảm bảo luôn là số thực
          trangThai: "CHO_DUYET",
          ghiChu: `Giao đến: ${userData.hoTen || "Khách hàng"} - ${address} - ${soDienThoai} (${paymentMethod})`,
          chiTiet: {
            create: cartItems.map((item: any) => ({
              sanPhamId: Number(item.id), 
              soLuong: Number(item.quantity),
              giaLucMua: parseFloat((item.giaBan || item.price).toString()),
            })),
          },
          thanhToan: {
            create: {
              phuongThuc: paymentMethod,
              trangThai: "CHUA_THANH_TOAN",
              // ✅ Nếu Schema của Khoa có cột soTien trong ThanhToan thì thêm vào đây:
              // soTien: parseFloat(totalAmount.toString()) 
            }
          }
        },
      });

      // 4. CẬP NHẬT KHO & NHẬT KÝ KHO
      for (const item of cartItems) {
        await tx.sanPham.update({
          where: { id: Number(item.id) },
          data: { 
            soLuongTon: { decrement: Number(item.quantity) } 
          },
        });

        await tx.nhatKyKhoHang.create({
          data: {
            sanPhamId: Number(item.id),
            soLuongThayDoi: -Number(item.quantity),
            loaiGiaoDich: "XUAT",
            lyDo: `Xuất kho đơn hàng #${order.id}`
          }
        });
      }

      return order;
    });

    return NextResponse.json({ 
      message: "💎 Sản Phẩm đã được đặt thành công!", 
      orderId: newOrder.id 
    });

  } catch (error: any) {
    console.error("❌ Lỗi vận hành:", error.message);
    return NextResponse.json({ 
      error: error.message 
    }, { status: 400 });
  }
}