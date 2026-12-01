import { useState } from "react";

const AttendanceControl = ({
  options = ["Present", "Late", "Absent"],
  value,
  onChange
}) => {
  const [selected, setSelected] = useState(value ?? options[0]);

  const handleSelect = (option) => {
    setSelected(option);
    onChange?.(option);
  };

  return (
    <div className="ud-segmented" role="group" aria-label="Attendance status">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="ud-segmented__item"
          aria-pressed={selected === option}
          onClick={() => handleSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default AttendanceControl;
