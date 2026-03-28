import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; 
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { soDienThoai, matKhau, hoTen, email } = body;

    if (!soDienThoai || !matKhau || !email) {
      return NextResponse.json({ error: "Điền đủ thông tin nhé Khoa!" }, { status: 400 });
    }

    // Kiểm tra trùng lặp
    const checkUser = await prisma.nguoiDung.findFirst({
      where: { OR: [{ soDienThoai }, { email }] }
    });

    if (checkUser) {
      return NextResponse.json({ error: "SĐT hoặc Email đã tồn tại!" }, { status: 400 });
    }

    const hashedMatKhau = await bcrypt.hash(matKhau, 10);

    // ✅ FIX LỖI: Đặt tên biến là 'newUser' thay vì 'hoTen' để không bị trùng
    const newUser = await prisma.nguoiDung.create({
      data: {
        soDienThoai,
        email,
        matKhau: hashedMatKhau,
        hoTen: hoTen || "Khách hàng mới",
        vaiTro: "USER"
      }
    });

    return NextResponse.json({ message: "Đăng ký thành công!", id: newUser.id });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}