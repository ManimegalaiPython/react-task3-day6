import React from "react";

// Button component with variants
const Task30_ReusableButton = ({ children, onClick, variant = "primary", disabled = false }) => {
  // Variant styles
  const baseStyle = "px-4 py-2 rounded font-semibold transition-colors duration-300";

  const variantStyles = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-300 text-gray-800 hover:bg-gray-400",
    danger: "bg-red-500 text-white hover:bg-red-600",
    success: "bg-green-500 text-white hover:bg-green-600",
    outline: "border border-blue-500 text-blue-500 hover:bg-blue-50",
  };

  const disabledStyle = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      className={`${baseStyle} ${variantStyles[variant]} ${disabledStyle}`}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </button>
  );
};

export default Task30_ReusableButton;
