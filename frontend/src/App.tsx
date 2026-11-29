import { Link, NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home"; import Create from "./pages/Create"; import Report from "./pages/Report";
import { About, Privacy } from "./pages/Static";

export default function App() {
  const cls = ({ isActive }: { isActive: boolean }) => `px-2 py-1 rounded ${isActive ? "bg-saffron/30" : "hover:bg-saffron/20"}`;
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only p-2">Skip to content</a>
      <header className="bg-maroon text-parchment">
        <nav className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 p-3" aria-label="Main">
          <Link to="/" className="font-cinzel text-lg text-gold">॥ Janma Patrika ॥</Link>
          <div className="flex gap-2 text-sm">
            <NavLink to="/" end className={cls}>Home</NavLink><NavLink to="/create" className={cls}>Create</NavLink>
            <NavLink to="/about" className={cls}>About</NavLink><NavLink to="/privacy" className={cls}>Privacy</NavLink>
          </div>
        </nav>
      </header>
      <main id="main" className="flex-1 max-w-5xl w-full mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} /><Route path="/create" element={<Create />} />
          <Route path="/report" element={<Report />} /><Route path="/report/:id" element={<Report />} />
          <Route path="/about" element={<About />} /><Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<p>Page not found. <Link className="underline" to="/">Go home</Link></p>} />
        </Routes>
      </main>
      <footer className="text-center text-xs text-stone-600 p-4">Place search © OpenStreetMap contributors. Traditional interpretations are cultural information, not predictions.</footer>
    </div>
  );
}
