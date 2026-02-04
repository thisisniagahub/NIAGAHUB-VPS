import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CommandPalette } from "@/components/ui/CommandPalette";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TheFMSMKT - F&B Affiliate Dashboard",
  description: "Your F&B affiliate marketing command center. Track content, analyze performance, and grow your revenue.",
  keywords: ["affiliate marketing", "F&B", "TikTok", "Shopee", "content creator", "TheFMSMKT"],
  metadataBase: new URL("https://thefmsmkt.com"),
  openGraph: {
    title: "TheFMSMKT - F&B Affiliate Dashboard",
    description: "Your F&B affiliate marketing command center",
    url: "https://thefmsmkt.com",
    siteName: "TheFMSMKT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TheFMSMKT - F&B Affiliate Dashboard",
    description: "Your F&B affiliate marketing command center",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} bg-zinc-950 text-zinc-50 antialiased`}>
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
