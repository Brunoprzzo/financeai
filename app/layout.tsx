import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinanceAI - Seu dinheiro, em perspectiva",
  description: "Organize suas finan�as, acompanhe seus objetivos e decida com mais clareza.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
