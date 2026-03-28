import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; 

export async function POST(req: Request) {
  try {
    // 1. Lấy session chuẩn (Dùng .user thay vì .hoTen bị lỗi replace)
    const session = await getServerSession(authOptions); 
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Khoa ơi, bạn cần đăng nhập để chốt đơn nhé!" }, { status: 401 });
    }

    const body = await req.json();
    const { cart, tongTien, diaChi, soDienThoai, phuongThuc } = body;

    // 2. Tìm người dùng trong bảng nguoiDung
    const user = await prisma.nguoiDung.findUnique({ 
      where: { email: session.user.email } 
    });

    if (!user) {
      return NextResponse.json({ error: "Tài khoản không tồn tại trên hệ thống." }, { status: 404 });
    }

    // 3. Chạy Transaction (Đảm bảo an toàn dữ liệu tuyệt đối)
    const result = await prisma.$transaction(async (tx) => {
      // ✅ Tạo đơn hàng (Đã sửa tên bảng & trường theo chuẩn 20 bảng)
      const donHang = await tx.donHang.create({
        data: {
          nguoiDungId: user.id,
          tongTien: Number(tongTien),
          trangThai: "CHO_DUYET",
          ghiChu: `Thanh toán qua ${phuongThuc}. SĐT: ${soDienThoai}. ĐC: ${diaChi}`,
          // Tạo chi tiết đơn hàng
          chiTiet: {
            create: cart.map((item: any) => ({
              sanPhamId: item.id,
              soLuong: item.quantity,
              giaLucMua: Number(item.giaBan), // Đảm bảo là kiểu số
            })),
          },
          // Tạo bản ghi thanh toán kèm theo
          // ✅ Bản fix cho API Checkout
thanhToan: {
  create: {
    phuongThuc: phuongThuc, // Ví dụ: "BANK_TRANSFER" hoặc "COD"
    trangThai: "CHUA_THANH_TOAN",
    // Tuyệt đối KHÔNG để dòng 'soTien: ...' ở đây nếu Schema không có cột này
  }
}
        },
      });

      // 4. Cập nhật kho hàng & Nhật ký kho cho từng sản phẩm
      for (const item of cart) {
        // Trừ số lượng tồn
        await tx.sanPham.update({
          where: { id: item.id },
          data: { soLuongTon: { decrement: item.quantity } }
        });

        // Ghi nhật ký kho (Rất quan trọng để theo dõi biến động)
        await tx.nhatKyKhoHang.create({
          data: {
            sanPhamId: item.id,
            soLuongThayDoi: -item.quantity,
            loaiGiaoDich: "XUAT",
            lyDo: `Xuất kho cho đơn hàng #${donHang.id}`
          }
        });
      }

      return donHang;
    });

    return NextResponse.json({ message: "Đặt hàng thành công!", orderId: result.id });

  } catch (error: any) {
    console.error("LỖI CHECKOUT:", error);
    return NextResponse.json({ 
      error: "Lỗi vận hành hệ thống", 
      details: error.message 
    }, { status: 500 });
  }
}