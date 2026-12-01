const PosterPlaceholder = ({ children = "Course poster goes here", className = "" }) => (
  <div className={`ud-poster-placeholder ${className}`.trim()}>
    {children}
  </div>
);

export default PosterPlaceholder;
