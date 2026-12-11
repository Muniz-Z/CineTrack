import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../Icon";
import "./TopHeader.css";

const pageTitles = {
  "/": "Início",
  "/buscar": "Buscar",
  "/lancamentos": "Lançamentos",
  "/pendentes": "Pendentes",
  "/assistidos": "Assistidos",
  "/favoritos": "Favoritos",
  "/estatisticas": "Estatísticas",
  "/configuracoes": "Configurações",
};

function TopHeader() {
  const { pathname } = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const title = pathname.startsWith("/movie/") ? "Detalhes do filme" : pageTitles[pathname] || "CineTrack";

  return (
    <header className="top-header">
      <div className="header-page-title">
        <h1>{title}</h1>
      </div>

      <div className="header-actions">
        <button className="notification-button" aria-label="Notificações">
          <img src="/images/icons/bell.svg" alt="" />
          <span className="notification-dot" />
        </button>

        <div className="header-divider" />

        <div className="profile-menu-wrap">
          <button
            className={`header-profile ${profileOpen ? "is-open" : ""}`}
            onClick={() => setProfileOpen((open) => !open)}
            aria-expanded={profileOpen}
          >
            <div className="profile-avatar">E</div>
            <span className="profile-copy">
              <strong>Eduardo</strong>
              <small>Perfil principal</small>
            </span>
            <Icon name="chevronDown" size={15} className="profile-chevron" />
          </button>

          {profileOpen && (
            <>
              <button className="profile-menu-backdrop" aria-label="Fechar menu" onClick={() => setProfileOpen(false)} />
              <div className="profile-dropdown">
                <div className="profile-dropdown-head">
                  <div className="profile-avatar">E</div>
                  <div>
                    <strong>Eduardo</strong>
                    <span>eduardo@cinetrack</span>
                  </div>
                </div>
                <div className="profile-dropdown-list">
                  <button><Icon name="users" /> Trocar perfil</button>
                  <Link to="/configuracoes" onClick={() => setProfileOpen(false)}><Icon name="sliders" /> Preferências</Link>
                  <button><Icon name="help" /> Ajuda e atalhos</button>
                </div>
                <div className="profile-dropdown-footer">
                  <button><Icon name="logout" /> Sair da conta</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default TopHeader;
