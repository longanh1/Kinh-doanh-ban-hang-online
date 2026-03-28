import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

// Hàm kiểm tra quyền ADMIN nhanh - Khớp với Schema NguoiDung.vaiTro
async function checkAdmin() {
  const session = await getServerSession(authOptions);
  // Khoa kiểm tra lại xem trong DB để là "ADMIN" hay "QUAN_LY" nhé
  return session && (session.user as any)?.role === "ADMIN";
}

// 1. LẤY DANH SÁCH (GET)
export async function GET() {
  try {
    const products = await prisma.sanPham.findMany({
      include: { danhMuc: true },
      orderBy: { id: 'desc' }
    });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json([], { status: 200 }); // Trả về mảng rỗng để Frontend không crash
  }
}

// 2. THÊM MỚI (POST)
export async function POST(req: Request) {
  // if (!(await checkAdmin())) return NextResponse.json({ error: "Cút ra ngoài!" }, { status: 403 });
  
  try {
    const body = await req.json();
    const product = await prisma.sanPham.create({
      data: {
        tenSanPham: body.tenSanPham || body.title,
        giaBan: parseFloat(body.giaBan || body.price || "0"),
        hinhAnh: body.hinhAnh || body.image || "",
        moTa: body.moTa || body.description || "",
        soLuongTon: parseInt(body.soLuongTon || body.stock || "0"),
        danhMucId: Number(body.danhMucId || 1), // Mặc định ID danh mục là 1
      }
    });
    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json({ error: "Lỗi thêm sản phẩm: " + error.message }, { status: 500 });
  }
}

// 3. CẬP NHẬT (PATCH)
export async function PATCH(req: Request) {
  // if (!(await checkAdmin())) return NextResponse.json({ error: "Không đủ quyền!" }, { status: 403 });

  try {
    const body = await req.json();
    const { id, ...updateData } = body;
    
    const updated = await prisma.sanPham.update({
      where: { id: Number(id) },
      data: {
        tenSanPham: updateData.tenSanPham,
        giaBan: updateData.giaBan ? parseFloat(updateData.giaBan) : undefined,
        soLuongTon: updateData.soLuongTon ? parseInt(updateData.soLuongTon) : undefined,
        hinhAnh: updateData.hinhAnh,
        moTa: updateData.moTa,
        danhMucId: updateData.danhMucId ? Number(updateData.danhMucId) : undefined,
      },
    });
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: "Lỗi cập nhật sản phẩm: " + error.message }, { status: 500 });
  }
}

// 4. XÓA (DELETE)
export async function DELETE(req: Request) {
  // if (!(await checkAdmin())) return NextResponse.json({ error: "Cấm xóa!" }, { status: 403 });

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "Thiếu ID" }, { status: 400 });

    // Xóa các bảng phụ trước để tránh lỗi Foreign Key
    await prisma.albumAnhSanPham.deleteMany({ where: { sanPhamId: Number(id) } });

    await prisma.sanPham.delete({
      where: { id: Number(id) },
    });
    return NextResponse.json({ message: "Đã xóa Sản Phẩm!" });
  } catch (error: any) {
    return NextResponse.json({ error: "Lỗi xóa sản phẩm: " + error.message }, { status: 500 });
  }
}