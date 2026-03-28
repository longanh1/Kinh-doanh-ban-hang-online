import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma"; 
import bcrypt from "bcrypt";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Số điện thoại",
      credentials: {
        // ✅ TRƯỜNG NÀY LÀ Ô NHẬP LIỆU (Giữ nguyên phone/password để dễ quản lý)
        phone: { label: "Số điện thoại hoặc Email", type: "text" },
        password: { label: "Mật khẩu", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.phone || !credentials?.password) return null;

        // Tìm người dùng trong bảng NguoiDung (Tiếng Việt)
        const user = await prisma.nguoiDung.findFirst({
          where: {
            OR: [
              { soDienThoai: credentials.phone },
              { email: credentials.phone }
            ]
          }
        });

        if (!user || !user.matKhau) return null;

        const isPasswordValid = await bcrypt.compare(credentials.password, user.matKhau);
        
        if (isPasswordValid) {
          // ✅ QUAN TRỌNG: Map từ tiếng Việt sang trường chuẩn của NextAuth (id, email, name)
          return { 
            id: user.id.toString(), 
            email: user.email, 
            name: user.hoTen,   // Trả về hoTen nhưng gán vào biến 'name'
            role: user.vaiTro   // Trả về vaiTro nhưng gán vào biến 'role'
          };
        }
        return null;
      }
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role; // Lúc này 'role' đã có giá trị từ hàm authorize
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };