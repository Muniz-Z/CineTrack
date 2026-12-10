
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
        <img src="/images/icons/logo.svg" alt="CineTrack" />
        </div>
        <h2>CineTrack</h2>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <span className="nav-label">EXPLORAR</span>

          <NavLink to="/" className="nav-item">
            <img src="/images/icons/home.svg" alt="" className="nav-icon" />
            Início
          </NavLink>

          <NavLink to="/buscar" className="nav-item">
              <img src="/images/icons/search.svg" alt="" className="nav-icon" />
               Buscar
          </NavLink>

          <NavLink to="/lancamentos" className="nav-item">
            <img src="/images/icons/releases.svg" alt="" className="nav-icon" />
            Lançamentos
          </NavLink>
        </div>

        <div className="nav-group">
          <span className="nav-label">MINHA BIBLIOTECA</span>

          <NavLink to="/pendentes" className="nav-item">
           <img src="/images/icons/bookmark.svg" alt="" className="nav-icon" />
            Pendentes
          </NavLink>

          <NavLink to="/assistidos" className="nav-item">
            <img src="/images/icons/watched.svg" alt="" className="nav-icon" />
            Assistidos
          </NavLink>

          <NavLink to="/favoritos" className="nav-item">
            <img src="/images/icons/heart.svg" alt="" className="nav-icon" />
            Favoritos
          </NavLink>

          <NavLink to="/estatisticas" className="nav-item">
            <img src="/images/icons/statistics.svg" alt="" className="nav-icon" />
            Estatísticas
          </NavLink>
        </div>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/configuracoes" className="nav-item">
         <img src="/images/icons/settings.svg" alt="" className="nav-icon" />
         Configurações
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
