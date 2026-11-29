import { Link, NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home"; import Create from "./pages/Create"; import Report from "./pages/Report";
import { About, Privacy } from "./pages/Static";

export default function App() {
  const cls = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md whitespace-nowrap ${isActive ? "bg-saffron/30 text-white" : "hover:bg-white/10"}`;
  return (
    <div className="min-h-dvh flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only p-2">Skip to content</a>
      <header className="bg-maroon text-parchment sticky top-0 z-30 shadow-md" style={{ paddingTop: "env(safe-area-inset-top)" }}>
        <nav className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-2" aria-label="Main">
          <Link to="/" className="font-cinzel text-lg sm:text-xl text-gold py-1">॥ Janma Patrika ॥</Link>
          <div className="flex gap-1 text-sm sm:text-base overflow-x-auto">
            <NavLink to="/" end className={cls}>Home</NavLink><NavLink to="/create" className={cls}>Create</NavLink>
            <NavLink to="/about" className={cls}>About</NavLink><NavLink to="/privacy" className={cls}>Privacy</NavLink>
          </div>
        </nav>
      </header>
      <main id="main" className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-8">
        <Routes>
          <Route path="/" element={<Home />} /><Route path="/create" element={<Create />} />
          <Route path="/report" element={<Report />} /><Route path="/report/:id" element={<Report />} />
          <Route path="/about" element={<About />} /><Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<p>Page not found. <Link className="underline" to="/">Go home</Link></p>} />
        </Routes>
      </main>
      <footer className="text-center text-xs text-stone-600 p-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
        Place search © OpenStreetMap contributors. Traditional interpretations are cultural information, not predictions.
      </footer>
    </div>
  );
}
