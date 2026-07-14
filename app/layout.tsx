import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abul Hasan — Mechanical Engineering Graduate",
  description:
    "Mechanical Engineering graduate from CUET with hands-on experience in CFD simulation, engineering analysis and technical problem-solving. Research, industrial experience, leadership and more.",
  keywords: [
    "Abul Hasan",
    "Mechanical Engineering",
    "CUET",
    "CFD",
    "ANSYS Fluent",
    "Engineering Portfolio",
  ],
  openGraph: {
    title: "Abul Hasan — Mechanical Engineering Graduate",
    description:
      "CFD simulation, engineering analysis and research — portfolio of Abul Hasan, Mechanical Engineering graduate from CUET.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
