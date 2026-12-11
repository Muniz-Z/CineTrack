import "./StatsCards.css";
import Icon from "../Icon";

const cards = [
  { key: "totalMovies", label: "Filmes assistidos", icon: "check", suffix: "" },
  { key: "totalHours", label: "Horas assistidas", icon: "clock", suffix: "h" },
  { key: "averageRating", label: "Nota média", icon: "star", suffix: "" },
  { key: "topGenre", label: "Gênero favorito", icon: "heart", suffix: "" },
];

export function StatsCards({ stats }) {
  return (
    <section className="stats-cards">
      {cards.map((card) => (
        <article className="stat-card" key={card.key}>
          <div className="stat-card-top">
            <span className="stat-label">{card.label}</span>
            <span className="stat-icon"><Icon name={card.icon} size={17} /></span>
          </div>
          <strong className={`stat-value ${card.key === "topGenre" ? "stat-value-text" : ""}`}>
            {stats[card.key] || (card.key === "topGenre" ? "—" : 0)}{card.suffix}
          </strong>
          <span className="stat-trend">{stats.totalMovies ? "Baseado na sua biblioteca" : "Sem dados ainda"}</span>
        </article>
      ))}
    </section>
  );
}
