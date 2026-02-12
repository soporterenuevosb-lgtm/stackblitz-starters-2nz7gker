"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Person = {
  id: string;
  nombre_completo: string;
  comuna: string | null;
  foto_url: string | null;
  estado_persona: string;
};

export default function PeoplePage() {
  const supabase = createClient();

  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    (async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("people")
        .select("id,nombre_completo,comuna,foto_url,estado_persona")
        .order("nombre_completo", { ascending: true })
        .limit(200);

      if (!mounted) return;

      if (error) {
        console.error("Supabase error:", error);
        setRows([]);
      } else {
        setRows((data ?? []) as Person[]);
      }

      setLoading(false);
    })();

    return () => {
      mounted = false;
    };
  }, [supabase]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return rows;
    return rows.filter((p) => p.nombre_completo.toLowerCase().includes(s));
  }, [q, rows]);

  return (
    <div className="mx-auto max-w-md px-4 pt-4">
      <header className="mb-3">
        <h1 className="text-xl font-semibold">Personas</h1>
        <p className="text-sm text-neutral-500">Vista tipo social.</p>
      </header>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar por nombre..."
        className="w-full rounded-2xl border bg-white px-4 py-3 outline-none focus:ring"
      />

      <div className="mt-4 space-y-3">
        {loading && <div className="text-sm text-neutral-500">Cargando...</div>}

        {!loading && filtered.length === 0 && (
          <div className="text-sm text-neutral-500">
            No hay personas o no tienes permisos.
          </div>
        )}

        {!loading &&
          filtered.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-3 rounded-2xl border bg-white p-3 shadow-sm"
            >
              <div className="h-12 w-12 overflow-hidden rounded-full bg-neutral-200">
                {p.foto_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.foto_url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>

              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{p.nombre_completo}</div>
                <div className="truncate text-xs text-neutral-500">
                  {(p.comuna ?? "Sin comuna") + " • " + p.estado_persona}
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
