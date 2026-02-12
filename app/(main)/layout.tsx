import Link from 'next/link';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-neutral-50">
      <main className="pb-20">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 border-t bg-white/90 backdrop-blur">
        <div className="mx-auto grid max-w-md grid-cols-3 px-2 py-2 text-sm">
          <Link
            className="rounded-xl px-3 py-2 text-center hover:bg-neutral-100"
            href="/people"
          >
            Personas
          </Link>
          <Link
            className="rounded-xl px-3 py-2 text-center hover:bg-neutral-100"
            href="/checkin"
          >
            Asistencia
          </Link>
          <Link
            className="rounded-xl px-3 py-2 text-center hover:bg-neutral-100"
            href="/menu"
          >
            Menú
          </Link>
        </div>
      </nav>
    </div>
  );
}
