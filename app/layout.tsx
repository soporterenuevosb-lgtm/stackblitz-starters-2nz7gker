import './globals.css';

export const metadata = {
  title: 'Renuevo App',
  description: 'MVP Iglesia',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-dvh bg-neutral-50 antialiased">{children}</body>
    </html>
  );
}
