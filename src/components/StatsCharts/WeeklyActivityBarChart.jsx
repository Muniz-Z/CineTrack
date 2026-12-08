import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function WeeklyActivityBarChart({ weeklyActivity }) {
  const weekOrder = ["seg.", "ter.", "qua.", "qui.", "sex.", "sáb.", "dom."];

  const data = weekOrder.map((day) => ({
    day,
    movies: weeklyActivity[day] || 0,
  }));

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>📅 Atividade Semanal</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="movies" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}