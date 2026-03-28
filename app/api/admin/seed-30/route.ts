import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const jewelryProducts = [
  // --- NHẪN ---
  { ten: "Nhẫn Kim Cương Eternal", gia: 25000000, loai: "Nhẫn", anh: "/images/products/nhan-kim-cuong-eternal.jpg" },
  { ten: "Nhẫn Vàng Ý 18K Luxury", gia: 8500000, loai: "Nhẫn", anh: "/images/products/nhan-vang-y-18k.jpg" },
  { ten: "Nhẫn Sapphire Đại Dương", gia: 15000000, loai: "Nhẫn", anh: "/images/products/nhan-sapphire.jpg" },
  { ten: "Nhẫn Ngọc Trai Đen Quý Tộc", gia: 12000000, loai: "Nhẫn", anh: "/images/products/nhan-ngoc-trai-den.jpg" },
  { ten: "Nhẫn Cưới Platinum Tình Yêu", gia: 30000000, loai: "Nhẫn", anh: "/images/products/nhan-cuoi-platinum.jpg" },

  // --- DÂY CHUYỀN ---
  { ten: "Mặt Dây Chuyền Ruby Huyết", gia: 18000000, loai: "Dây chuyền", anh: "/images/products/day-chuyen-ruby.jpg" },
  { ten: "Dây Chuyền Vàng Trắng Tinh Khiết", gia: 9000000, loai: "Dây chuyền", anh: "/images/products/day-chuyen-vang-trang.jpg" },
  { ten: "Vòng Cổ Ngọc Trai Biển Đông", gia: 22000000, loai: "Dây chuyền", anh: "/images/products/vong-co-ngoc-trai.jpg" },
  { ten: "Dây Chuyền Trái Tim Vàng", gia: 5500000, loai: "Dây chuyền", anh: "/images/products/day-chuyen-heart-gold.jpg" },
  { ten: "Mặt Dây Chuyền Emerald Lục Bảo", gia: 27000000, loai: "Dây chuyền", anh: "/images/products/day-chuyen-emerald.jpg" },

  // --- KHUYÊN TAI ---
  { ten: "Bông Tai Kim Cương Giọt Nước", gia: 15500000, loai: "Khuyên tai", anh: "/images/products/khuyen-tai-kim-cuong.jpg" },
  { ten: "Khuyên Tai Vàng Nụ Cổ Điển", gia: 3500000, loai: "Khuyên tai", anh: "/images/products/khuyen-tai-vang-nu.jpg" },
  { ten: "Bông Tai Ngọc Trai Akoya", gia: 7000000, loai: "Khuyên tai", anh: "/images/products/khuyen-tai-ngoc-trai.jpg" },
  { ten: "Khuyên Tai Bạc Ý Cao Cấp", gia: 1200000, loai: "Khuyên tai", anh: "/images/products/khuyen-tai-bac-y.jpg" },
  { ten: "Bông Tai Dáng Dài Dạ Hội", gia: 4500000, loai: "Khuyên tai", anh: "/images/products/khuyen-tai-dang-dai.jpg" },

  // --- VÒNG TAY ---
  { ten: "Lắc Tay Vàng 24K Rồng Phượng", gia: 45000000, loai: "Vòng tay", anh: "/images/products/vong-tay-24k.jpg" },
  { ten: "Vòng Tay Kim Cương Tinh Sảo", gia: 55000000, loai: "Vòng tay", anh: "/images/products/vong-tay-kim-cuong.jpg" },
  { ten: "Lắc Tay Charm Bạc Pandora", gia: 2500000, loai: "Vòng tay", anh: "/images/products/vong-tay-charm.jpg" },
  { ten: "Vòng Tay Đá Phong Thủy May Mắn", gia: 3800000, loai: "Vòng tay", anh: "/images/products/vong-tay-phong-thuy.jpg" },
  { ten: "Lắc Cứng Vàng Trắng Ý", gia: 12500000, loai: "Vòng tay", anh: "/images/products/vong-tay-vang-trang.jpg" },

  // --- ĐỒNG HỒ ---
  { ten: "Đồng Hồ Rolex Submariner", gia: 450000000, loai: "Đồng hồ", anh: "/images/products/dong-ho-rolex.jpg" },
  { ten: "Đồng Hồ Cartier Tank Elegance", gia: 120000000, loai: "Đồng hồ", anh: "/images/products/dong-ho-cartier.jpg" },
  { ten: "Đồng Hồ Tissot Nữ Quyến Rũ", gia: 15000000, loai: "Đồng hồ", anh: "/images/products/dong-ho-tissot.jpg" },
  { ten: "Đồng Hồ Omega Seamaster", gia: 180000000, loai: "Đồng hồ", anh: "/images/products/dong-ho-omega.jpg" },
  { ten: "Đồng Hồ Hublot Gold Limited", gia: 550000000, loai: "Đồng hồ", anh: "/images/products/dong-ho-hublot.jpg" },

  // --- BỘ TRANG SỨC ---
  { ten: "Bộ Trang Sức Cưới Hoàng Gia", gia: 150000000, loai: "Bộ trang sức", anh: "/images/products/bo-trang-suc-cuoi.jpg" },
  { ten: "Bộ Kim Cương Dạ Hội Đẳng Cấp", gia: 850000000, loai: "Bộ trang sức", anh: "/images/products/bo-kim-cuong-da-hoi.jpg" },
  { ten: "Set Ngọc Trai Quý Phái Blue", gia: 45000000, loai: "Bộ trang sức", anh: "/images/products/bo-ngoc-trai.jpg" },
  { ten: "Bộ Vàng Ý Đính Đá Emerald", gia: 35000000, loai: "Bộ trang sức", anh: "/images/products/bo-vang-y.jpg" },
  { ten: "Combo Phụ Kiện Modern 2026", gia: 10000000, loai: "Bộ trang sức", anh: "/images/products/bo-combo-phu-kien.jpg" },
];

export async function GET() {
  try {
    // 1. Dọn dẹp tuyệt đối (Xóa từ bảng phụ đến bảng chính)
    await prisma.chiTietDonHang.deleteMany({});
    await prisma.danhGiaSanPham.deleteMany({});
    await prisma.danhSachYeuThich.deleteMany({});
    await prisma.nhatKyKhoHang.deleteMany({});
    await prisma.albumAnhSanPham.deleteMany({});
    await prisma.sanPham.deleteMany({});
    await prisma.danhMucChinh.deleteMany({});

    // 2. Tạo Danh mục
    const uniqueCategories = Array.from(new Set(jewelryProducts.map(p => p.loai)));
    const createdCategories = await Promise.all(
      uniqueCategories.map(cat => 
        prisma.danhMucChinh.create({ data: { tenDanhMuc: cat } })
      )
    );

    // 3. Bơm 30 sản phẩm với đường dẫn ảnh NỘI BỘ
    let count = 0;
    for (const item of jewelryProducts) {
      const dm = createdCategories.find(c => c.tenDanhMuc === item.loai);
      if (!dm) continue;

      const newProduct = await prisma.sanPham.create({
        data: {
          tenSanPham: item.ten,
          giaBan: item.gia,
          hinhAnh: item.anh, // Đường dẫn ảnh trong thư mục public
          moTa: `${item.ten} - Sản Phẩm 2026 của Admin Khoa.`,
          soLuongTon: 20,
          danhMucId: dm.id,
        }
      });

      await prisma.albumAnhSanPham.create({
        data: {
          sanPhamId: newProduct.id,
          duongDanAnh: item.anh
        }
      });
      count++;
    }

    return NextResponse.json({ 
      success: true, 
      message: `💎 Khoa ơi! Đã dọn sạch và bơm lại ${count} món với ẢNH THẬT thành công!` 
    });

  } catch (error: any) {
    return NextResponse.json({ error: "Lỗi Seed: " + error.message }, { status: 500 });
  }
}