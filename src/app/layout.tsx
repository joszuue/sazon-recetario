import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "./globals.css";
import { Suspense } from "react";
import Navbar, { NavbarView } from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Sazón · Recetario del mundo",
    template: "%s · Sazón",
  },
  description:
    "Explora recetas de todo el mundo, filtra por categoría, descubre un plato al azar y guarda tus favoritas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <Suspense fallback={<NavbarView pathname={null} />}>
          <Navbar />
        </Suspense>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
