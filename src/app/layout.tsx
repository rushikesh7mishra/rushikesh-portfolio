
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rushikesh Mishra | AI Full Stack Developer",
  description:
    "Portfolio of Rushikesh Mishra — AI Full Stack Developer specializing in AI agents, LLM applications and scalable web solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
