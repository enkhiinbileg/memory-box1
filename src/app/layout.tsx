import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["cyrillic", "latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Memory Box - Дурсамжийн Хайрцаг | Хайртай хүндээ өгөх төгс бэлэг",
  description: "Таны сэтгэлд хоногшсон нандин дурсамжуудыг мөнхлөх, хөгжимтэй, гэрэлтэй модон хайрцаг. Хайртай хүндээ өгөх хамгийн гоё бэлэг.",
  openGraph: {
    title: "Memory Box - Дурсамжийн Хайрцаг",
    description: "Хөгжимтэй, Гэрэлтэй, Таны 4 талт зурагтай. Хайртай хүнээ баярлуул.",
    images: ["/product.png"],
    locale: "mn_MN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
