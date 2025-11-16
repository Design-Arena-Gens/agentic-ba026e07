import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Solar Flying Wing",
  description: "An SVG illustration of a solar-powered flying wing",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
