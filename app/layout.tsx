import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dawit Andom | Systemutvikling",
  description: "Portefølje for Dawit Andom, IT-student ved Universitetet i Agder. Fullstack, sikkerhet og GIS.",
  openGraph: {
    title: "Dawit Andom | Systemutvikling",
    description: "IT-student ved Universitetet i Agder. Fullstack, sikkerhet og GIS.",
    images: ["/dawit.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  );
}
