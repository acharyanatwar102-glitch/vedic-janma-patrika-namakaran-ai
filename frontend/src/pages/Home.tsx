import { Link } from "react-router-dom";
export default function Home() {
  return (
    <section className="text-center py-10">
      <p className="deva text-3xl text-maroon">श्री गणेशाय नमः</p>
      <h1 className="font-cinzel text-4xl text-maroon mt-3">Vedic Janma Patrika &amp; Namakaran</h1>
      <p className="max-w-2xl mx-auto mt-4 text-stone-700">Enter your baby’s birth details to receive a Sanskrit-first Janma Patrika: Panchang, Nakshatra and Pada, Janma Akshara, Kundli chart, numerology and name suggestions, calculated with Swiss Ephemeris (Lahiri ayanamsa).</p>
      <Link to="/create" className="btn mt-6">Create Janma Patrika</Link>
      <div className="grid sm:grid-cols-3 gap-4 mt-10 text-left">
        {[["Panchang", "Tithi, Nakshatra, Yoga, Karana, Vara, sunrise and moonrise for the exact birth place and time."],
          ["Kundli", "North and South Indian charts drawn from real calculated positions."],
          ["Namakaran", "Names matched to the Janma Akshara with a transparent, adjustable ranking."]].map(([t, d]) => (
          <div key={t} className="rounded-lg border border-gold bg-white/70 p-4"><h2 className="font-cinzel text-maroon">{t}</h2><p className="text-sm mt-1">{d}</p></div>))}
      </div>
    </section>
  );
}
