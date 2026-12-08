import "./Lists.css";

function Lists() {
  return (
    <section className="lists-section">
      <h2>Suas Listas</h2>

      <div className="lists-grid">
        {/* Quero Ver */}
        <div className="list-card">
          <h3>⏰ Quero Ver (8)</h3>

          <div className="list-item">
            <div className="poster" />
            <div className="info">
              <strong>Filme Pendente</strong>
              <span>Ação • 2025</span>
            </div>

            <div className="actions">
              ✔️ 🗑️
            </div>
          </div>
        </div>

        {/* Assistido */}
        <div className="list-card">
          <h3>✅ Assistido (24)</h3>

          <div className="list-item">
            <div className="poster" />
            <div className="info">
              <strong>Filme Concluído</strong>
              <span>Comédia • 2025</span>
            </div>

            <div className="actions">
              ⭐ 🗑️
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Lists;