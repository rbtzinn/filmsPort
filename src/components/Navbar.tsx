import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Heart, Home, Film, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  };

  const navItems = [
    { to: "/", icon: Home, label: "Início" },
    { to: "/my-list", icon: Heart, label: "Minha Lista" },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "gradient-navbar"}`}>
        <div className="flex items-center justify-between px-4 md:px-12 py-3">
          <Link to="/" className="flex items-center gap-2 group">
            <Film className="w-8 h-8 text-primary transition-transform duration-300 group-hover:scale-110" />
            <span className="text-xl font-bold tracking-tight text-foreground">
              Stream<span className="text-primary">Vibe</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${location.pathname === item.to ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center animate-scale-in">
                <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar filmes..." className="bg-secondary/80 text-foreground placeholder:text-muted-foreground px-4 py-2 rounded-l-md text-sm outline-none w-48 md:w-64 border border-border focus:border-primary transition-colors" />
                <button type="button" onClick={() => setSearchOpen(false)} className="bg-secondary/80 border border-l-0 border-border px-3 py-2 rounded-r-md text-muted-foreground hover:text-foreground transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="text-muted-foreground hover:text-foreground transition-colors p-2">
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border flex justify-around py-2 z-50">
        {navItems.map((item) => (
          <Link key={item.to} to={item.to} className={`flex flex-col items-center gap-0.5 text-xs transition-colors ${location.pathname === item.to ? "text-primary" : "text-muted-foreground"}`}>
            <item.icon className="w-5 h-5" />
            {item.label}
          </Link>
        ))}
        <button onClick={() => setSearchOpen(true)} className="flex flex-col items-center gap-0.5 text-xs text-muted-foreground">
          <Search className="w-5 h-5" />
          Buscar
        </button>
      </div>
    </>
  );
};

export default Navbar;
