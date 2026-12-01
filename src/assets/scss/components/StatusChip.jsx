const StatusChip = ({ status, children, className = "" }) => {
  const label = children ?? status;
  const variant = (status ?? String(label ?? "")).toLowerCase();

  return (
    <span className={`ud-chip ud-chip--${variant} ${className}`.trim()}>
      {label}
    </span>
  );
};

export default StatusChip;
