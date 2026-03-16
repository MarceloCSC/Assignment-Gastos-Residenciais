import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import CategoriasPage from "./pages/CategoriasPage";
import PessoasPage from "./pages/PessoasPage";
import RelatoriosPage from "./pages/RelatoriosPage";
import TransacoesPage from "./pages/TransacoesPage";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-content">
          <h1 className="app-title">Controle de Gastos Residenciais</h1>

          <nav className="app-nav">
            <NavLink
              to="/pessoas"
              className={({ isActive }) =>
                isActive ? "app-nav-link app-nav-link-active" : "app-nav-link"
              }
            >
              Pessoas
            </NavLink>

            <NavLink
              to="/categorias"
              className={({ isActive }) =>
                isActive ? "app-nav-link app-nav-link-active" : "app-nav-link"
              }
            >
              Categorias
            </NavLink>

            <NavLink
              to="/transacoes"
              className={({ isActive }) =>
                isActive ? "app-nav-link app-nav-link-active" : "app-nav-link"
              }
            >
              Transações
            </NavLink>

            <NavLink
              to="/relatorios"
              className={({ isActive }) =>
                isActive ? "app-nav-link app-nav-link-active" : "app-nav-link"
              }
            >
              Relatórios
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <div className="app-page">
          <Routes>
            <Route path="/" element={<Navigate to="/pessoas" replace />} />
            <Route path="/pessoas" element={<PessoasPage />} />
            <Route path="/categorias" element={<CategoriasPage />} />
            <Route path="/transacoes" element={<TransacoesPage />} />
            <Route path="/relatorios" element={<RelatoriosPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
