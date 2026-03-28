import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  }

  try {
    const orders = await prisma.order.findMany({
      where: { 
        hoTenId: parseInt((session.hoTen as any).id) 
      },
      include: {
        items: {
          include: {
            product: true 
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    // QUAN TRỌNG: Phải trả về dữ liệu sau khi lấy xong
    return NextResponse.json(orders);

  } catch (error) {
    // Khối catch này xử lý nếu Prisma bị lỗi kết nối hoặc truy vấn sai
    console.error("Lỗi lấy lịch sử đơn hàng:", error);
    return NextResponse.json({ error: "Lỗi hệ thống khi lấy lịch sử" }, { status: 500 });
  }
}