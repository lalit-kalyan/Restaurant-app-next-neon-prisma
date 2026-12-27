import { NextAuthOptions, getServerSession, User } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "./connect";

declare module "next-auth" {
  interface Session {
    user: User & {
      isAdmin: boolean;
      phone?: string | null;
    };
  }
  interface User {
    isAdmin?: boolean;
    phone?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    isAdmin: boolean;
    phone?: string | null;
  }
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Phone and Password",
      credentials: {
        phone: { label: "Phone", type: "text", placeholder: "Mobile Number" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.phone || !credentials?.password) {
          throw new Error("Please enter both phone number and password");
        }

        const userModel = prisma.user as any;
        const user = await userModel.findFirst({
          where: {
            phone: credentials.phone,
          },
        });

        if (!user || !user.password) {
          throw new Error("No user found with this phone number");
        }

        const isPasswordMatch = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordMatch) {
          throw new Error("Invalid password");
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin ?? false,
          phone: user.phone,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async session({ token, session }) {
      if (token) {
        session.user.isAdmin = token.isAdmin;
        session.user.phone = token.phone;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.isAdmin = (user as any).isAdmin ?? false;
        token.phone = (user as any).phone;
      } else if (token.email) {
        const userModel = prisma.user as any;
        const userInDb = await userModel.findUnique({
          where: {
            email: token.email,
          },
        });
        token.isAdmin = userInDb?.isAdmin ?? false;
        token.phone = userInDb?.phone;
      }
      return token;
    },
  },
};

//*.............SESSION FOR SERVER SIDE COMPONENTS................
export const getAuthSession = () => getServerSession(authOptions);
