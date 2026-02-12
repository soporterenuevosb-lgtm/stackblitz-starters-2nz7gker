export default function MenuPage() {
  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <h1 className="text-xl font-semibold">Menú</h1>
      <p className="text-sm text-neutral-500">Opciones / parametrización.</p>

      <div className="mt-4 space-y-2">
        <div className="rounded-2xl border bg-white p-4">Motivos de ausencia</div>
        <div className="rounded-2xl border bg-white p-4">Ministerios</div>
        <div className="rounded-2xl border bg-white p-4">Grupos</div>
      </div>
    </div>
  );
}
