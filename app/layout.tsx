import type { Metadata } from "next";
import { DM_Sans, Funnel_Display } from "next/font/google";
import "./globals.css";
import ProgressBar from "@/components/progress-bar";
import { ThemeProvider } from "@/components/theme-provider";

const funnelDisplay = Funnel_Display({
  variable: "--font-funnel-display",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "dennwill's Portfolio",
  description: "My portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* flags JS as on so reveal animations can start hidden */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${funnelDisplay.variable} ${dmSans.variable} transition-colors`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <ProgressBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
