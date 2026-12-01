const FormField = ({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  name,
  as = "input",
  rows = 3,
  ...props
}) => {
  const control = as === "textarea" ? (
    <textarea
      className="ud-textarea"
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      {...props}
    />
  ) : as === "select" ? (
    <select className="ud-select" name={name} value={value} onChange={onChange} {...props}>
      {props.children}
    </select>
  ) : (
    <input
      className="ud-input"
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      {...props}
    />
  );

  return (
    <label className="ud-field">
      <span className="ud-label">{label}</span>
      <span className={`ud-field__control ${as === "textarea" ? "ud-field__control--textarea" : ""}`}>
        {control}
      </span>
    </label>
  );
};

export default FormField;
