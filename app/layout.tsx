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
    "Led by Chef Nompumelelo Angela Manana (QCTO Occupational Chef — Level 5) in Dinwiddie, Germiston, Gauteng. Hot kitchen, cold kitchen, patisserie, banqueting, and bespoke private catering.",
  openGraph: {
    title: "Lelo & Co. | Bespoke Private Catering & Culinary Experiences",
    description:
      "Craft, precision, and contemporary plating across kitchen & patisserie — bespoke private dining, banqueting, and catering across Gauteng and South Africa.",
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
