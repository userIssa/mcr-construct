import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Webster Inspection Services Limited | Oil & Gas Engineering & Integrity",
  description:
    "Webster Inspection Services Limited is an indigenous Nigerian oil and gas servicing company delivering testing, calibration, engineering, and asset integrity solutions across upstream, midstream, and downstream sectors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
