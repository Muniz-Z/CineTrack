import { useEffect, useState } from "react";
import { getStats } from "../utils/stats";
import { StatsCards } from "../components/StatsCards/StatsCards";
import { GenresPieChart } from "../components/StatsCharts/GenresPieChart";
import { WeeklyActivityBarChart } from "../components/StatsCharts/WeeklyActivityBarChart";

function Stats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    setStats(getStats());
  }, []);

  if (!stats) return null;

  return (
    <div>
      <h1>Estatísticas</h1>

      {/* Cards numéricos */}
      <StatsCards stats={stats} />
      
    {/* Gráfico de gêneros */}
    <GenresPieChart genreStats={stats.genreStats} />
    
    <WeeklyActivityBarChart weeklyActivity={stats.weeklyActivity} />
    </div>
    
  );
}
export default Stats;