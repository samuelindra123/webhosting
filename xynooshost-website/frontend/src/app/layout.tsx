import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "XynoosHost - Modern Web Hosting Platform with Cluster Management",
  description: "Deploy, scale, and manage your web infrastructure with XynoosHost. Powered by AWS Lightsail, Appwrite, and Cloudflare. Total control over your clusters and domains.",
  keywords: ["XynoosHost", "web hosting", "cluster management", "AWS Lightsail", "Appwrite", "Cloudflare", "DevOps", "cloud hosting", "server management"],
  authors: [{ name: "XynoosHost Team" }],
  openGraph: {
    title: "XynoosHost - Modern Web Hosting Platform",
    description: "Deploy, scale, and manage your web infrastructure with powerful cluster management tools",
    url: "https://xynooshost.com",
    siteName: "XynoosHost",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "XynoosHost - Modern Web Hosting Platform",
    description: "Deploy, scale, and manage your web infrastructure with powerful cluster management tools",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
