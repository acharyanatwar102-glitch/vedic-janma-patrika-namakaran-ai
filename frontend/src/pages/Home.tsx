import { Link } from "react-router-dom";

function Mandala() {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden className="mx-auto w-40 sm:w-56 h-auto" fill="none" stroke="#D4AF37">
      {petals.map((a) => <ellipse key={a} cx="0" cy="-58" rx="9" ry="26" transform={`rotate(${a})`} strokeWidth="1.4" />)}
      {petals.map((a) => <ellipse key={"i" + a} cx="0" cy="-34" rx="5" ry="14" transform={`rotate(${a + 11.25})`} stroke="#FF9933" strokeWidth="1.2" />)}
      <circle r="90" stroke="#800000" strokeWidth="1.5" /><circle r="12" fill="#800000" stroke="none" />
      <text y="6" textAnchor="middle" fontSize="16" fill="#FDF5E6" stroke="none" className="deva">ॐ</text>
    </svg>
  );
}

export default function Home() {
  const features = [
    ["पञ्चाङ्ग", "Panchang", "Tithi, Nakshatra, Yoga, Karana, Vara, sunrise and moonrise for the exact birth place and time."],
    ["कुण्डली", "Kundli", "North and South Indian charts drawn from real calculated planetary positions."],
    ["नामकरण", "Namakaran", "Names matched to the Janma Akshara with a transparent, adjustable ranking."],
  ];
  return (
    <section className="text-center">
      <div className="py-6 sm:py-10">
        <Mandala />
        <p className="deva text-2xl sm:text-3xl text-maroon mt-4">श्री गणेशाय नमः</p>
        <h1 className="font-cinzel text-3xl sm:text-5xl text-maroon mt-3 leading-tight">Vedic Janma Patrika<br className="sm:hidden" /> &amp; Namakaran</h1>
        <p className="max-w-2xl mx-auto mt-4 text-stone-700 text-base sm:text-lg">
          Enter your baby’s birth details to receive a Sanskrit-first Janma Patrika: Panchang, Nakshatra and Pada, Janma Akshara, Kundli chart, numerology and name suggestions, calculated with Swiss Ephemeris (Lahiri ayanamsa).
        </p>
        <Link to="/create" className="btn mt-6 !px-8 text-lg">Create Janma Patrika</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-left mt-4">
        {features.map(([sa, en, d]) => (
          <div key={en} className="card p-5">
            <p className="deva text-xl text-maroon">{sa}</p><h2 className="font-cinzel text-maroon">{en}</h2>
            <p className="text-sm mt-2 text-stone-700">{d}</p>
          </div>))}
      </div>
    </section>
  );
}
