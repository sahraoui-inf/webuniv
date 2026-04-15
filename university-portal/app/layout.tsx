import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "University Portal",
  description: "Portal universitaire pour les actualités, événements et formations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
