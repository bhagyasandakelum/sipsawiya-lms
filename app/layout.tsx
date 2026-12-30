import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import AuthProviderWrapper from "@/components/providers/auth-provider";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Sipsawiya | Find your class. Move forward.",
  description: "Discover classes, get to know your teachers, and keep your learning in one place with Sipsawiya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <AuthProviderWrapper>
          {children}
        </AuthProviderWrapper>
      </body>
    </html>
  );
}
