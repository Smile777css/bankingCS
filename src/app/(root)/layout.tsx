//layout that contains the main sidebar components and things like that
import type { Metadata } from "next";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
        SIDEBAR
        {children}
    </html>
  );
}
  