import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route"; 

// Hàm kiểm tra quyền Admin dùng chung (Đã sửa session.user)
async function checkAdmin() {
  const session = await getServerSession(authOptions);
  // ✅ FIX: Đổi hoTen thành user để khớp với NextAuth đã fix
  const userRole = (session?.user as any)?.role;
  if (!session || userRole !== "ADMIN") {
    return false;
  }
  return true;
}

// 1. Lấy toàn bộ đơn hàng
export async function GET() {
  const isAdmin = await checkAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Quyền truy cập bị từ chối!" }, { status: 403 });
  }

  try {
    const orders = await prisma.donHang.findMany({ 
      include: {
        nguoiDung: { select: { hoTen: true, email: true } },
        chiTiet: { include: { sanPham: true } }
      },
      // ✅ FIX LỖI 2353: Đổi createdAt thành ngayDat theo đúng Schema của Khoa
      orderBy: { 
        ngayDat: "desc" 
      } 
    });
    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 2. Cập nhật trạng thái đơn hàng (Hàm PATCH Khoa đang gọi ở Frontend)
export async function PATCH(req: Request) {
  const isAdmin = await checkAdmin();
  if (!isAdmin) {
    return NextResponse.json({ error: "Bạn không có quyền thực hiện thao tác này!" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { id, trangThai } = body; // ✅ Nhận 'trangThai' từ Frontend gửi lên

    // ✅ FIX: Cập nhật đúng bảng donHang và trường trangThai
    const updated = await prisma.donHang.update({
      where: { id: Number(id) },
      data: { trangThai: trangThai },
    });
    
    return NextResponse.json({ message: "Cập nhật thành công", updated });
  } catch (error: any) {
    return NextResponse.json({ error: "Lỗi cập nhật: " + error.message }, { status: 500 });
  }
}