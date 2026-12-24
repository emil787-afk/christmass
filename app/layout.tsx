import type { Metadata, Viewport } from "next";
import { Poppins, Dancing_Script } from "next/font/google";
import { christmasConfig } from "@/config/christmas";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: christmasConfig.siteTitle,
  description: christmasConfig.siteDescription,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071526",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${dancingScript.variable} scroll-smooth`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#071526] font-sans text-[#FFF4DE] antialiased selection:bg-[#E7C778]/30 selection:text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}
