const StatCard = ({ value, label, className = "" }) => (
  <article className={`ud-stat ${className}`.trim()}>
    <strong className="ud-stat__value">{value}</strong>
    <span className="ud-stat__label">{label}</span>
  </article>
);

export default StatCard;
