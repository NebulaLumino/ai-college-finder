import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI College Finder",
  description: "Find colleges and scholarships matched to your profile with AI",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
