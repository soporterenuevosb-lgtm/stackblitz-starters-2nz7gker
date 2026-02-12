import Link from 'next/link';

export default function Home() {
  return (
    <div className="mx-auto max-w-md p-4">
      <h1 className="text-2xl font-semibold">Renuevo App</h1>
      <p className="mt-1 text-sm text-neutral-600">
        MVP: Personas + Asistencia
      </p>

      <div className="mt-4 space-y-2">
        <Link className="block rounded-xl border bg-white p-4" href="/people">
          Ir a Personas →
        </Link>
        <Link className="block rounded-xl border bg-white p-4" href="/checkin">
          Ir a Asistencia →
        </Link>
      </div>
    </div>
  );
}
