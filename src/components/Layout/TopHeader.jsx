
import "./TopHeader.css";

function TopHeader() {
  return (
    <header className="top-header">
      <div className="header-page-title">
        <h1>Início</h1>
      </div>

      <div className="header-actions">
        <button className="notification-button">
        <img src="/images/icons/bell.svg" alt="Notificações" />
        </button>

        <div className="header-divider"></div>

        <div className="header-profile">
          <div className="profile-avatar">E</div>

          <span>Eduardo</span>

          <img src="/images/icons/chevron-down.svg" alt=""className="profile-chevron"/>
        </div>
      </div>
    </header>
  );
}

export default TopHeader;
