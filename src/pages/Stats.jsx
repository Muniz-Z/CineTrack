import { useState } from "react";
import { getStats } from "../utils/stats";
import { StatsCards } from "../components/StatsCards/StatsCards";
import { GenresPieChart } from "../components/StatsCharts/GenresPieChart";
import { WeeklyActivityBarChart } from "../components/StatsCharts/WeeklyActivityBarChart";
import Icon from "../components/Icon";
import "./Stats.css";

function Stats() {
  const [stats] = useState(() => getStats());

  return (
    <div className="page-shell stats-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Seu ritmo no cinema</span>
          <h1>Estatísticas</h1>
          <p>Uma visão clara dos seus hábitos e preferências ao longo do tempo.</p>
        </div>
        <span className="page-count">Atualizado agora</span>
      </header>

      <StatsCards stats={stats} />

      {stats.totalMovies === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><Icon name="grid" size={24} /></div>
          <h2>Seu painel começa com o primeiro filme</h2>
          <p>Marque títulos como assistidos para acompanhar gêneros, notas e sua atividade semanal.</p>
        </div>
      ) : (
        <div className="stats-charts-grid">
          <GenresPieChart genreStats={stats.genreStats} />
          <WeeklyActivityBarChart weeklyActivity={stats.weeklyActivity} />
        </div>
      )}

      <section className="stats-insight">
        <div className="stats-insight-icon"><Icon name="star" size={20} /></div>
        <div>
          <span className="eyebrow">Insight da biblioteca</span>
          <h2>{stats.totalMovies ? `${stats.topGenre || "Cinema"} está liderando suas escolhas` : "Comece a construir seu perfil de cinema"}</h2>
          <p>{stats.totalMovies ? `Você já dedicou cerca de ${stats.totalHours} horas a ${stats.totalMovies} histórias. Continue marcando seus filmes para tornar os insights mais precisos.` : "Conforme sua biblioteca crescer, o CineTrack mostrará padrões e descobertas sobre o que você mais gosta."}</p>
        </div>
      </section>
    </div>
  );
}

export default Stats;
