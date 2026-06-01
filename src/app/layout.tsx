import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Don Arii Gamerstore | Hardware & Gaming al mejor precio",
    template: "%s | Don Arii Gamerstore",
  },
  description:
    "Tu tienda de hardware gaming en Argentina. CPUs, GPUs, RAM, almacenamiento y periféricos. Productos nuevos y usados garantizados.",
  keywords: ["gaming", "hardware", "PC", "Argentina", "CPUs", "GPUs", "gamerstore"],
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Don Arii Gamerstore",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} font-sans bg-[#0a0a0a] text-gray-100 antialiased`}>
        <Navbar />
        <main id="main-content" className="min-h-screen pt-16">
          {children}
        </main>
        <footer className="border-t border-gray-800 py-8 mt-16">
          <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 Don Arii Gamerstore. Todos los derechos reservados.
            </p>
            <p className="text-gray-600 text-xs">
              Desarrollado con <span className="text-[#39ff14]">Next.js</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
