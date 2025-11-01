import React from "react";

const Dropdown = ({ label, options, value, onChange, disabled }) => {
  return (
    <div className="dropdown">
      <label>{label}: </label>
      <select value={value || ""} onChange={onChange} disabled={disabled}>
        <option value="">Select {label}</option>
        {options?.map((opt, index) => (
          <option key={index} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
