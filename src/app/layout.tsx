import type { Metadata } from "next";
import { Inter, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClientInitializer } from "@/components/ClientInitializer";
import { AppBackground } from "@/components/layout/AppBackground";
import { VoraCopilot } from "@/components/ui/VoraCopilot";
import { GlobalSearch } from "@/components/layout/GlobalSearch";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VORA Super App",
  description: "High-end e-commerce Super App featuring a Bazaar Noir aesthetic.",
  appleWebApp: {
    capable: true,
    title: "VORA",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AppBackground />
          <ClientInitializer>
            {children}
          </ClientInitializer>
          <VoraCopilot />
          <GlobalSearch />
        </ThemeProvider>
      </body>
    </html>
  );
}
