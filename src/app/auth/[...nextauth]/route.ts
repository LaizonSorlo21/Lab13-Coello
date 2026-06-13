import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

// Usuarios en memoria (simulación de BD)
const users: { id: string; name: string; email: string; password: string }[] = [];

// Control de intentos fallidos
const loginAttempts: Record<string, { count: number; lockedUntil?: number }> = {};

const MAX_ATTEMPTS = 5;
const LOCK_TIME_MS = 5 * 60 * 1000; // 5 minutos

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = credentials.email;
        const now = Date.now();

        // Verificar bloqueo
        const attempts = loginAttempts[email];
        if (attempts?.lockedUntil && now < attempts.lockedUntil) {
          throw new Error("Cuenta bloqueada. Intenta más tarde.");
        }

        const user = users.find((u) => u.email === email);
        if (!user) {
          throw new Error("Credenciales inválidas");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);

        if (!isValid) {
          const current = loginAttempts[email] || { count: 0 };
          current.count += 1;

          if (current.count >= MAX_ATTEMPTS) {
            current.lockedUntil = now + LOCK_TIME_MS;
            current.count = 0;
          }

          loginAttempts[email] = current;
          throw new Error("Credenciales inválidas");
        }

        // Login exitoso — resetear intentos
        delete loginAttempts[email];

        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
  pages: {
    signIn: "/signIn",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
export { users }; // exportar para el registro