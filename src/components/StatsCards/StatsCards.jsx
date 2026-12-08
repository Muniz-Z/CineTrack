import "./StatsCards.css";

export function StatsCards({ stats }) {
  return (
    <section className="stats-cards">
      <div className="stat-card">
        <span className="stat-label">Filmes assistidos</span>
        <strong className="stat-value">{stats.totalMovies}</strong>
      </div>

      <div className="stat-card">
        <span className="stat-label">Horas assistidas</span>
        <strong className="stat-value">{stats.totalHours}h</strong>
      </div>

      <div className="stat-card">
        <span className="stat-label">Nota média</span>
        <strong className="stat-value">{stats.averageRating}</strong>
      </div>
      <div className="stat-card">
  <span className="stat-label">Gênero favorito</span>
  <strong className="stat-value">
    {stats.topGenre || "—"}
  </strong>
</div>
    </section>
  );
}