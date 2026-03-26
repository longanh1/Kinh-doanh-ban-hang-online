const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // Xóa sạch dữ liệu cũ để tránh trùng lặp
  await prisma.product.deleteMany()

  // Thêm 4 sản phẩm mẫu vào MySQL
  await prisma.product.createMany({
    data: [
      { 
        title: "Nhẫn Bạc Ruby", 
        price: 250000, 
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500", 
        description: "Bạc cao cấp đính đá Ruby tự nhiên." 
      },
      { 
        title: "Dây Chuyền Vàng", 
        price: 450000, 
        image: "https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?w=500", 
        description: "Vàng tây 10K thiết kế tinh xảo." 
      },
      { 
        title: "Vòng Tay Ngọc", 
        price: 150000, 
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500", 
        description: "Ngọc trai tự nhiên phong cách cổ điển." 
      },
      { 
        title: "Khuyên Tai Kim Cương", 
        price: 300000, 
        image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=500", 
        description: "Kim cương nhân tạo lấp lánh." 
      },
    ],
  })
  console.log("✅ Đã bơm dữ liệu vào MySQL thành công!")
}

main().then(async () => { await prisma.$disconnect() })