import Credentials from "next-auth/providers/credentials";
import User from "@/models/User";
import { connectDB } from "./db";
import bcrypt from "bcrypt";

export const authOptions = {
  providers: [
    Credentials({
      async authorize(credentials) {
        await connectDB();

        const user = await User.findOne({ email: credentials.email });
        if (!user) return null;

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password
        );
        if (!isValid) return null;

        // 👇 what goes into session
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          nid: user.nid,
          contact: user.contact,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.nid = user.nid;
        token.contact = user.contact;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.nid = token.nid;
      session.user.contact = token.contact;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
