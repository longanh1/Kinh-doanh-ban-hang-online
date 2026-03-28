import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route"; // ✅ Quan trọng: Phải có authOptions

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    
    // 1. Lấy Session chuẩn (Dùng authOptions để đọc được dữ liệu user)
    const session = await getServerSession(authOptions);
    
    // 2. Tìm người dùng từ Email trong Session
    let userRecord = null;
    if (session?.user?.email) {
      userRecord = await prisma.nguoiDung.findUnique({ 
        where: { email: session.user.email } 
      });
    }

    // 3. Logic trả lời tự động (Giữ nguyên sự tinh tế của Khoa)
    let reply = "Chào Khoa! Mình là trợ lý Victus. Bạn đang quan tâm đến dòng trang sức nào thế?";
    const msg = message.toLowerCase();

    if (msg.includes("nhẫn")) {
      reply = "💎 Dòng nhẫn Kim Cương Eternal đang có sẵn tại kho, giảm giá 15% cho riêng Khoa hôm nay đó!";
    } else if (msg.includes("giá") || msg.includes("bao nhiêu")) {
      reply = "💰 Các Sản Phẩm bên mình có giá từ 1.200.000đ. Khoa muốn tìm phân khúc cao cấp hay phổ thông?";
    } else if (msg.includes("ship") || msg.includes("giao hàng")) {
      reply = "🚚 Victus miễn phí giao hàng hỏa tốc toàn quốc cho đơn trên 10 triệu nhé!";
    }

    // 4. LƯU VÀO DATABASE (Bảng LichSuChatBot chuẩn 20 bảng)
    await prisma.lichSuChatBot.create({
      data: {
        nguoiDungId: userRecord?.id || null, // Lưu ID nếu đã đăng nhập, không thì để null
        cauHoiKhachHang: message,
        cauTraLoiAI: reply,
      }
    });

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("Lỗi Chatbot:", error.message);
    return NextResponse.json({ error: "Lỗi hệ thống Chatbot: " + error.message }, { status: 500 });
  }
}