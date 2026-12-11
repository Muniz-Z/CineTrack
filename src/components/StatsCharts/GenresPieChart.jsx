import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#8b5cf6", "#a78bfa", "#6d50c4", "#c4b5fd", "#5b3ca9", "#d8ccff"];

export function GenresPieChart({ genreStats }) {
  const data = Object.entries(genreStats).map(([name, value]) => ({ name, value }));

  return (
    <section className="chart-panel">
      <div className="chart-heading"><div>
        <h2>Gêneros mais assistidos</h2>
        <p>Distribuição da sua biblioteca</p>
        </div>
      </div>

      <div className="genre-chart-layout">
        <div className="chart-canvas">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>

              <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={4} stroke="none">
                {data.map((item, index) => <Cell key={item.name} fill={COLORS[index % COLORS.length]} />)}
              </Pie>

              <Tooltip contentStyle={{ background: "#151925", border: "1px solid #303647", borderRadius: 10, fontSize: 11 }} />

            </PieChart>

          </ResponsiveContainer>
        </div>
        <div className="chart-legend">
          {data.slice(0, 5).map((item, index) => (
            <div key={item.name}>
              <span style={{ background: COLORS[index % COLORS.length] }} />
              <strong>{item.name}</strong>
              <small>{item.value}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
