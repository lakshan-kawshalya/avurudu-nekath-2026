import type { Metadata } from "next";
import { Inter, Noto_Sans_Sinhala } from "next/font/google";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/hooks/useLanguage";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// Configure the Sinhala font with a CSS variable
const notoSinhala = Noto_Sans_Sinhala({
  weight: ["400", "500", "600", "700"],
  subsets: ["sinhala"],
  variable: "--font-noto-sinhala",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Avurudu Nekath 2026",
  description: "Auspicious times for the 2026 Sinhala & Tamil New Year",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${notoSinhala.variable} bg-neutral-50 text-neutral-900`}
      >
        <LanguageProvider>
          {children}
          <Toaster position="top-center" richColors theme="system" />
        </LanguageProvider>
      </body>
    </html>
  );
}
