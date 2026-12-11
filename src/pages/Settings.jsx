import { useState } from "react";
import Icon from "../components/Icon";
import "./Settings.css";

function Toggle({ checked, onChange }) {
  return <button className={`setting-toggle ${checked ? "is-on" : ""}`} onClick={() => onChange(!checked)} aria-pressed={checked}><span /></button>;
}

function Settings() {
  const [preferences, setPreferences] = useState({
    releases: true,
    reminders: false,
    favorites: true,
    adult: false,
    motion: true,
  });

  function update(key, value) {
    setPreferences((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="page-shell settings-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Sua experiência</span>
          <h1>Configurações</h1>
          <p>Ajuste o CineTrack para combinar com seu jeito de descobrir filmes.</p>
        </div>
      </header>

      <div className="settings-layout">
        <aside className="settings-nav">
          <a href="#perfil" className="active"><Icon name="user" /> Perfil</a>
          <a href="#aparencia"><Icon name="palette" /> Aparência</a>
          <a href="#notificacoes"><Icon name="bell" /> Notificações</a>
          <a href="#privacidade"><Icon name="shield" /> Privacidade</a>
        </aside>

        <div className="settings-content">
          <section className="settings-panel" id="perfil">
            <div className="settings-panel-title">
              <div className="settings-icon"><Icon name="user" /></div>
              <div><h2>Perfil</h2><p>Informações que aparecem na sua conta.</p></div>
            </div>
            <div className="profile-settings">
              <div className="profile-avatar profile-avatar-large">E</div>
              <div><strong>Foto do perfil</strong><p>PNG ou JPG de até 5 MB</p></div>
              <button className="secondary-button">Alterar foto</button>
            </div>
            <div className="settings-form-grid">
              <label>Nome de exibição<input defaultValue="Eduardo" /></label>
              <label>Idioma<select defaultValue="pt-BR"><option value="pt-BR">Português (Brasil)</option><option value="en">English</option></select></label>
              <label>Região dos lançamentos<select defaultValue="BR"><option value="BR">Brasil</option><option value="US">Estados Unidos</option></select></label>
              <label>Gênero favorito<select defaultValue="action"><option value="action">Ação e aventura</option><option value="drama">Drama</option><option value="comedy">Comédia</option></select></label>
            </div>
          </section>

          <section className="settings-panel" id="aparencia">
            <div className="settings-panel-title">
              <div className="settings-icon"><Icon name="palette" /></div>
              <div><h2>Aparência</h2><p>Escolha como sua biblioteca é apresentada.</p></div>
            </div>
            <div className="theme-options">
              <button className="theme-option is-selected"><span className="theme-preview dark" /><strong>Escuro</strong><small>Atual</small></button>
              <button className="theme-option"><span className="theme-preview dim" /><strong>Meia-noite</strong><small>Mais contraste</small></button>
            </div>
            <div className="setting-row"><div><strong>Animações suaves</strong><p>Movimentos e transições discretas na interface.</p></div><Toggle checked={preferences.motion} onChange={(value) => update("motion", value)} /></div>
          </section>

          <section className="settings-panel" id="notificacoes">
            <div className="settings-panel-title">
              <div className="settings-icon"><Icon name="bell" /></div>
              <div><h2>Notificações</h2><p>Decida o que merece chamar sua atenção.</p></div>
            </div>
            <div className="setting-row"><div><strong>Novos lançamentos</strong><p>Avise quando filmes aguardados chegarem aos cinemas.</p></div><Toggle checked={preferences.releases} onChange={(value) => update("releases", value)} /></div>
            <div className="setting-row"><div><strong>Lembretes da lista</strong><p>Sugestões ocasionais com base nos seus pendentes.</p></div><Toggle checked={preferences.reminders} onChange={(value) => update("reminders", value)} /></div>
            <div className="setting-row"><div><strong>Novidades dos favoritos</strong><p>Atualizações sobre continuações e títulos relacionados.</p></div><Toggle checked={preferences.favorites} onChange={(value) => update("favorites", value)} /></div>
          </section>

          <section className="settings-panel" id="privacidade">
            <div className="settings-panel-title">
              <div className="settings-icon"><Icon name="shield" /></div>
              <div><h2>Conteúdo e privacidade</h2><p>Controle recomendações e dados da biblioteca.</p></div>
            </div>
            <div className="setting-row"><div><strong>Exibir conteúdo adulto</strong><p>Inclui títulos classificados para maiores nas buscas.</p></div><Toggle checked={preferences.adult} onChange={(value) => update("adult", value)} /></div>
            <div className="settings-actions"><button className="secondary-button">Exportar biblioteca</button><button className="danger-button">Limpar histórico</button></div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Settings;
