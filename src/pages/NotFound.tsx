import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-6xl font-black text-primary mb-4">404</h1>
    <p className="text-xl text-foreground mb-2">Página não encontrada</p>
    <p className="text-muted-foreground mb-8">O conteúdo que você procura não existe.</p>
    <Link to="/" className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-primary/90 transition-all">
      <Home className="w-5 h-5" />Voltar ao Início
    </Link>
  </div>
);

export default NotFound;
