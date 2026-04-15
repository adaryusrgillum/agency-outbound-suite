import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agency Outbound Engine",
  description: "Automated business outreach and personalized website proposals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-background text-foreground selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
