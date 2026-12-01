const UploadBox = ({ label, accept, onChange, name }) => (
  <label className="ud-upload">
    <span>{label}</span>
    <input
      type="file"
      name={name}
      accept={accept}
      onChange={onChange}
    />
  </label>
);

export default UploadBox;
