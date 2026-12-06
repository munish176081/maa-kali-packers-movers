import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./animations.css";
import "./sections.css";
import "./footer.css";

export const metadata: Metadata = {
  title: "Maa Kali Packers and Movers | Call 9582780672",
  description:
    "Maa Kali Packers and Movers - safe home shifting, office relocation, vehicle transport and packing services. Call 9582780672 for a free quote.",
  keywords: [
    "packers and movers",
    "Maa Kali Packers and Movers",
    "home shifting",
    "office relocation",
    "household goods transport",
  ],
};

export const viewport: Viewport = {
  themeColor: "#7a0c12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
