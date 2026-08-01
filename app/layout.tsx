import type { Metadata } from "next";
import { Roboto, Roboto_Slab } from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { site } from "@/lib/site";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  display: "swap",
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.fullName,
  description: site.metaDescription,
  openGraph: {
    title: site.fullName,
    description: site.metaDescription,
    url: site.url,
    siteName: site.fullName,
    type: "website",
    images: [{ url: "/open_graph_logo.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.fullName,
    description: site.metaDescription,
    images: ["/open_graph_logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// Runs before first paint so a dark-mode visitor never sees a white flash.
const themeScript = `(function(){try{var s=localStorage.getItem("theme-setting")||"system";var d=s==="dark"||(s==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var e=document.documentElement;e.setAttribute("data-theme-setting",s);e.setAttribute("data-theme",d?"dark":"light")}catch(_){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${roboto.variable} ${robotoSlab.variable} antialiased`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: inline script must run before first paint to avoid a theme flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
