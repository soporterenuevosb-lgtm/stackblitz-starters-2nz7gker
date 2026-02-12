export default function PeoplePage() {
  const fake = [
    {
      id: '1',
      nombre: 'Camila Soto',
      comuna: 'San Bernardo',
      estado: 'activo',
    },
    {
      id: '2',
      nombre: 'Rodrigo Pérez',
      comuna: 'San Bernardo',
      estado: 'activo',
    },
  ];
  console.log('ENV URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <h1 className="text-xl font-semibold">Personas</h1>
      <p className="text-sm text-neutral-500">Vista tipo “social”.</p>

      <div className="mt-4 space-y-3">
        {fake.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-3 rounded-2xl border bg-white p-3 shadow-sm"
          >
            <div className="h-12 w-12 rounded-full bg-neutral-200" />
            <div className="min-w-0 flex-1">
              <div className="truncate font-medium">{p.nombre}</div>
              <div className="truncate text-xs text-neutral-500">
                {p.comuna} • {p.estado}
              </div>
            </div>
            <button className="rounded-xl border px-3 py-2 text-sm hover:bg-neutral-50">
              Ver
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
