import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Loader2, Search } from "lucide-react";
import { api } from "../api";

const schema = z.object({
  name: z.string().max(80).optional(),
  gender: z.enum(["boy", "girl", "unisex"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
  time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Enter time (24-hour)"),
  time_exact: z.boolean(),
  place: z.string().max(200).optional(),
  latitude: z.number({ invalid_type_error: "Enter latitude" }).min(-90).max(90),
  longitude: z.number({ invalid_type_error: "Enter longitude" }).min(-180).max(180),
  timezone: z.string().optional(),
  tradition: z.enum(["north", "south", "east", "west"]),
  numerology_system: z.enum(["chaldean", "pythagorean"]),
  save: z.boolean(),
});
type F = z.infer<typeof schema>;
type Hit = { display_name: string; latitude: number; longitude: number; timezone: string | null };

export default function Create() {
  const nav = useNavigate();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<F>({
    resolver: zodResolver(schema),
    defaultValues: { gender: "unisex", time_exact: true, tradition: "north", numerology_system: "chaldean", save: false, time: "06:00:00" } as any,
  });
  const [q, setQ] = useState(""); const [hits, setHits] = useState<Hit[]>([]); const [busy, setBusy] = useState(false);
  const [searching, setSearching] = useState(false); const [err, setErr] = useState("");

  async function search() {
    if (q.trim().length < 2) return;
    setSearching(true); setErr("");
    try { const r = await api<Hit[]>(`/api/geocode?q=${encodeURIComponent(q)}`); setHits(r); if (!r.length) setErr("No places found. Try a nearby city or enter coordinates manually."); }
    catch (e: any) { setErr(e.message); } finally { setSearching(false); }
  }
  function pick(h: Hit) { setValue("place", h.display_name); setValue("latitude", h.latitude); setValue("longitude", h.longitude); setValue("timezone", h.timezone ?? ""); setHits([]); }

  async function onSubmit(v: F) {
    setBusy(true); setErr("");
    try {
      const body = { ...v, timezone: v.timezone || null, name: v.name || null };
      const r = await api("/api/patrika/generate", { method: "POST", body: JSON.stringify(body) });
      sessionStorage.setItem("vjp_result", JSON.stringify(r));
      nav(r.id ? `/report/${r.id}` : "/report");
    } catch (e: any) { setErr(e.message); setBusy(false); }
  }
  const E = ({ k }: { k: keyof F }) => errors[k] ? <p role="alert" className="text-red-700 text-sm">{String(errors[k]?.message)}</p> : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card grid gap-4 max-w-2xl mx-auto p-4 sm:p-6" noValidate>
      <div><p className="deva text-maroon text-lg">जन्म विवरण</p><h1 className="font-cinzel text-2xl text-maroon">Birth details</h1></div>
      <div><label className="label" htmlFor="name">Baby’s name (optional)</label><input id="name" className="input" {...register("name")} /></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className="label" htmlFor="gender">Gender</label><select id="gender" className="input" {...register("gender")}><option value="boy">Boy</option><option value="girl">Girl</option><option value="unisex">Unisex / not specified</option></select></div>
        <div><label className="label" htmlFor="date">Date of birth</label><input id="date" type="date" className="input" {...register("date")} /><E k="date" /></div>
        <div><label className="label" htmlFor="time">Birth time (24-hour, with seconds)</label><input id="time" type="time" step="1" className="input" {...register("time")} /><E k="time" /></div>
        <label className="flex items-center gap-2 sm:mt-6"><input type="checkbox" className="h-5 w-5 accent-[#800000]" {...register("time_exact")} /> Time is exact (untick if approximate)</label>
      </div>
      <fieldset className="border border-gold rounded-md p-3">
        <legend className="px-1 text-maroon text-sm">Birthplace</legend>
        <div className="flex gap-2"><input aria-label="Search place" className="input" placeholder="City, State, Country" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); search(); } }} />
          <button type="button" className="btn-alt" onClick={search} disabled={searching}>{searching ? <Loader2 className="animate-spin" size={16} /> : <Search size={16} />} Search</button></div>
        {hits.length > 0 && <ul className="mt-2 border rounded bg-white divide-y">{hits.map((h) => <li key={h.display_name}><button type="button" className="w-full text-left p-2 hover:bg-orange-50" onClick={() => pick(h)}>{h.display_name}</button></li>)}</ul>}
        <div className="grid sm:grid-cols-3 gap-3 mt-3">
          <div><label className="label" htmlFor="lat">Latitude</label><input id="lat" className="input" inputMode="decimal" {...register("latitude", { valueAsNumber: true })} /><E k="latitude" /></div>
          <div><label className="label" htmlFor="lon">Longitude</label><input id="lon" className="input" inputMode="decimal" {...register("longitude", { valueAsNumber: true })} /><E k="longitude" /></div>
          <div><label className="label" htmlFor="tz">Timezone (auto if blank)</label><input id="tz" className="input" placeholder="Asia/Kolkata" {...register("timezone")} /></div>
        </div>
        <input type="hidden" {...register("place")} />
      </fieldset>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className="label" htmlFor="trad">Regional tradition</label><select id="trad" className="input" {...register("tradition")}>
          <option value="north">North Indian (Purnimanta, North chart)</option><option value="south">South Indian (Amanta, South chart)</option>
          <option value="west">West Indian (Amanta, North chart)</option><option value="east">East Indian (Amanta; chart falls back to North)</option></select></div>
        <div><label className="label" htmlFor="num">Numerology system</label><select id="num" className="input" {...register("numerology_system")}><option value="chaldean">Chaldean</option><option value="pythagorean">Pythagorean</option></select></div>
      </div>
      <label className="flex items-start gap-2"><input type="checkbox" className="h-5 w-5 mt-0.5 shrink-0 accent-[#800000]" {...register("save")} /> Save a link to this report (stores calculated data; you get a delete key)</label>
      {err && <p role="alert" className="text-red-700">{err}</p>}
      <button className="btn w-full sm:w-fit" disabled={busy}>{busy ? <><Loader2 className="animate-spin" size={16} /> Calculating the heavens…</> : "Generate Janma Patrika"}</button>
    </form>
  );
}
