// Button — Demo
// Generic clickable button used across CarWash screens.
import React from "react";

export default function Button({ children, label, onPress, disabled }) {
  return (
    <button className="btn" onClick={onPress} disabled={disabled} style={{ padding: "8px 14px", margin: 4 }}>
      {children || label}
    </button>
  );
}
