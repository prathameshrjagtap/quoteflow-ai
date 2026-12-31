export default function StatsCard({ title, value, sub }) {
  return (
    <div className="kpi-card">
      <h3 className="kpi-label">{title}</h3>
      <p className="kpi-value">{value}</p>
      {sub && <p className="kpi-sub">{sub}</p>}
    </div>
  );
}
