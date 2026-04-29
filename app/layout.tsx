import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Mahenth M — Premium Developer Portfolio",
    template: "%s | Mahenth M",
  },
  description:
    "Java + Spring Boot + React developer portfolio. Premium glassmorphism UI, projects, experience, certificates, and contact.",
  keywords: [
    "Mahenth M",
    "Java Developer",
    "Full Stack Developer",
    "Spring Boot",
    "React",
    "Portfolio",
    "Software Engineer",
  ],
  openGraph: {
    title: "Mahenth M — Premium Developer Portfolio",
    description:
      "Java + Spring Boot + React developer portfolio with premium glass UI.",
    url: "https://example.com",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
