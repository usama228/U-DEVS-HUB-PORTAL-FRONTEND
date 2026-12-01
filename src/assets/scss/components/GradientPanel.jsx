const GradientPanel = ({ children = "Gradient panel", className = "" }) => (
  <div className={`ud-gradient-panel ${className}`.trim()}>
    <span className="ud-gradient-panel__title">{children}</span>
  </div>
);

export default GradientPanel;
