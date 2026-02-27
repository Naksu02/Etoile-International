import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Étoile International Montessori | Luxury Montessori Preschool in Petaling Jaya",
  description:
    "Étoile International Montessori is a premium Montessori preschool in Petaling Jaya, Selangor. Exclusive, high-end early years education for discerning families in PJ, Damansara, Bangsar and Subang Jaya.",
  metadataBase: new URL("https://www.example-etoile-montessori.com"),
  keywords: [
    "Montessori Petaling Jaya",
    "Montessori preschool Malaysia",
    "international preschool PJ",
    "luxury Montessori school",
    "Étoile International Montessori",
    "preschool Damansara",
    "preschool Bangsar",
    "preschool Subang Jaya"
  ],
  openGraph: {
    title: "Étoile International Montessori | Petaling Jaya",
    description:
      "A private, high-end Montessori environment in the heart of Petaling Jaya for children 2–6 years.",
    type: "website",
    locale: "en_MY"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="luxury-gradient min-h-screen">
        {children}
      </body>
    </html>
  );
}

