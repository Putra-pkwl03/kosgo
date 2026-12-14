import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'text' },
        identifier: { label: 'Identifier', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const rawIdentifier = (credentials?.identifier || credentials?.email || '')
          .toString()
          .trim();
        const password = credentials?.password?.toString() || '';

        if (!rawIdentifier || !password) return null;

        const normalizedEmail = rawIdentifier.toLowerCase();

        const foundUser = await prisma.user.findFirst({
          where: {
            OR: [
              { email: normalizedEmail },
              { phone: rawIdentifier },
            ],
          },
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            password: true,
            role: true,
            isBlocked: true,
          },
        });

        if (!foundUser || !foundUser.password || foundUser.isBlocked) {
          return null;
        }

        const isPasswordValid = await bcrypt.compare(password, foundUser.password);
        if (!isPasswordValid) return null;

        return {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          phone: foundUser.phone,
          role: foundUser.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.name = user.name;
        token.email = user.email;
        token.phone = user.phone;
      }

      if (trigger === 'update' && token.id) {
        const user = await prisma.user.findUnique({
          where: { id: token.id },
          select: {
            name: true,
            email: true,
            phone: true,
            role: true,
            isBlocked: true,
          },
        });

        if (user && !user.isBlocked) {
          token.name = user.name;
          token.email = user.email;
          token.phone = user.phone;
          token.role = user.role;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.phone = token.phone;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
});