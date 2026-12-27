import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexora Growth | Growth Powered by Intelligence",
  description: "Nexora Growth helps ambitious small businesses grow through lead generation, paid advertising, high-converting landing pages, AI automation and creative strategy.",
  metadataBase: new URL("https://nexoragrowth.com")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}