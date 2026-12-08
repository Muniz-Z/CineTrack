
import { useEffect, useState } from "react";
import { getLists } from "../../utils/lists";
import { getFavorites } from "../../utils/Favorites";
import "./LibrarySummary.css";

function LibrarySummary() {
  const [summary, setSummary] = useState({
    pending: 0,
    watched: 0,
    favorites: 0,
  });

  useEffect(() => {
    const lists = getLists();
    const favorites = getFavorites();

    setSummary({
      pending: lists.watchlist.length,
      watched: lists.watched.length,
      favorites: favorites.length,
    });
  }, []);

const cards = [
  {
    title: "Pendentes",
    value: summary.pending,
    icon: "/images/icons/bookmark.svg",
    description: "Filmes para assistir",
  },
  {
    title: "Assistidos",
    value: summary.watched,
    icon: "/images/icons/watched.svg",
    description: "Filmes que você já viu",
  },
  {
    title: "Favoritos",
    value: summary.favorites,
    icon: "/images/icons/heart.svg",
    description: "Seus filmes favoritos",
  },
];

  return (
    <section className="library-summary">
      {cards.map((card) => (
        <div className="summary-card" key={card.title}>
          <div className="summary-card-top">
            <span className="summary-card-title">
              {card.title}
            </span>

            <span className="summary-card-icon">
             <img src={card.icon} alt="" />
            </span>
          </div>

          <strong className="summary-card-value">
            {card.value}
          </strong>

          <span className="summary-card-description">
            {card.description}
          </span>
        </div>
      ))}
    </section>
  );
}

export default LibrarySummary;
