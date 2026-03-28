import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  // Chỉ cho phép đánh giá khi đã đăng nhập
  if (!session) {
    return NextResponse.json({ error: "Bạn cần đăng nhập để đánh giá!" }, { status: 401 });
  }

  try {
    const { productId, rating, comment } = await req.json();

    // Giả lập lưu vào bảng Review (Khoa nhớ thêm model Review vào schema.prisma nhé)
    console.log(`hoTen ${session.hoTen?.hoTen} đánh giá ${rating} sao cho sản phẩm ${productId}`);

    return NextResponse.json({ message: "Cảm ơn Khoa đã đánh giá sản phẩm!" });
  } catch (error) {
    return NextResponse.json({ error: "Lỗi gửi đánh giá" }, { status: 500 });
  }
}