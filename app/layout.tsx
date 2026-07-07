import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Meow Meow — L'univers félin : races, soins, comportements & curiosités",
  description:
    "Un site élégant et passionné dédié aux chats : découvrez les races de chats, les conseils de soins, le comportement félin et les curiosités qui font leur charme.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-bg text-ink antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
