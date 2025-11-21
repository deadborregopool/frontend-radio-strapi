import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
   title: 'LATINFOLK RADIO - Tu música, tu cultura',
  description: 'Escucha LATINFOLK RADIO en vivo. Las últimas noticias, programación y eventos de nuestra radio.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="font-sans min-h-screen">
        {/* Header se renderiza una sola vez, en la parte superior */}
        <Header />
        
        {/* El children son todas las páginas (page.js, calendario/page.js, etc.) */}
        <div className="flex-grow">
          {children}
        </div>
        
        {/* Footer se renderiza una sola vez, en la parte inferior */}
        <Footer />
      </body>
    </html>
  );
}
