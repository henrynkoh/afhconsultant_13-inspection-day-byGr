import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AFH Consultant Curriculum - Inspection Day Training",
  description: "Comprehensive training curriculum for AFH consultants, advisors, and concierges",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

