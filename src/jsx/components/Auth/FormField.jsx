import PropTypes from 'prop-types';

function FormField({
  label,
  name,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  ...props
}) {
  return (
    <label className="ud-field">
      <span className="ud-label">{label}</span>
      <span className="ud-field__control">
        <input
          className="ud-input"
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          {...props}
        />
      </span>
    </label>
  );
}

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
};

export default FormField;
