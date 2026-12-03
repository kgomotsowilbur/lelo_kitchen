import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lelo-kitchen.vercel.app"),
  title: "Lelo & Co. | Bespoke Private Catering & Culinary Experiences",
  description:
    "Led by Chef Nompumelelo Manana in Mpumalanga and available nationwide across South Africa. Bespoke private dining, weddings, corporate galas, and curated culinary moments.",
  openGraph: {
    title: "Lelo & Co. | Bespoke Private Catering & Culinary Experiences",
    description:
      "A world-class culinary studio bringing unforgettable bespoke dining moments to your most important occasions across South Africa.",
    url: "https://lelo-kitchen.vercel.app",
    images: [
      {
        url: "/lelo-co-og.jpg",
        width: 1024,
        height: 1024,
        alt: "Lelo & Co. Catering & Events",
      },
    ],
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
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background text-foreground font-body selection:bg-primary/30 selection:text-foreground">
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "#161211",
              border: "1px solid rgba(217, 155, 140, 0.28)",
              color: "#f5ece8",
            },
          }}
        />
      </body>
    </html>
  );
}
