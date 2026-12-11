import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export function WeeklyActivityBarChart({ weeklyActivity }) {
  const weekOrder = ["seg.", "ter.", "qua.", "qui.", "sex.", "sáb.", "dom."];
  const data = weekOrder.map((day) => ({ day, movies: weeklyActivity[day] || 0 }));

  return (
    <section className="chart-panel">
      <div className="chart-heading"><div>
        <h2>Atividade semanal</h2>
        <p>Filmes concluídos por dia</p>
        </div>
      </div>

      <div className="bar-chart-canvas">
        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data} margin={{ top: 10, right: 0, left: -28, bottom: 0 }}>

            <CartesianGrid stroke="#252b3a" strokeDasharray="3 5" vertical={false} />

            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#788094", fontSize: 10 }} />

            <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#788094", fontSize: 10 }} />

            <Tooltip cursor={{ fill: "rgba(139,92,246,.06)" }} contentStyle={{ background: "#151925", border: "1px solid #303647", borderRadius: 10, fontSize: 11 }} />

            <Bar dataKey="movies" fill="#8b5cf6" radius={[6, 6, 2, 2]} maxBarSize={32} />

          </BarChart>
          
        </ResponsiveContainer>
      </div>
    </section>
  );
}
