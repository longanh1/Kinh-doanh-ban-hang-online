import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET(
  req: Request, 
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    // 1. Chờ lấy ID từ params (Chuẩn Next.js 15)
    const resolvedParams = await params;
    const productId = parseInt(resolvedParams.id);

    // 2. Kiểm tra ID hợp lệ
    if (isNaN(productId)) {
      return NextResponse.json({ message: "ID không hợp lệ" }, { status: 400 });
    }

    // 3. Tìm sản phẩm trong MySQL (Sửa từ product -> sanPham)
    const product = await prisma.sanPham.findUnique({
      where: { id: productId },
      include: {
        danhMuc: true, // Lấy thêm tên danh mục để hiện lên web cho xịn
        albumAnh: true // Lấy thêm các ảnh phụ trong Album
      }
    });

    // 4. Trả về kết quả
    if (!product) {
      return NextResponse.json(
        { message: "Sản Phẩm này không tồn tại trong MySQL của Khoa!" }, 
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error: any) {
    console.error("Lỗi kết nối MySQL:", error.message);
    return NextResponse.json(
      { error: "Lỗi kết nối MySQL rồi Khoa ơi! Kiểm tra lại tên bảng nhé." }, 
      { status: 500 }
    );
  }
}