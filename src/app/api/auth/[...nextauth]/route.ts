import NextAuth from "next-auth";
import Providers from "next-auth/providers";

const authOptions = {
  providers: [
    Providers.Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // Add more providers as needed
  ],
  // Add any additional NextAuth options here
};

export default NextAuth(authOptions);
