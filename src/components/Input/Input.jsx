import React, { useState } from "react";
import "./Input.css";

const Input = ({ onSubmit }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    if (!input) return;

    onSubmit(input);
    setInput("");
  };
  return (
    <div className="container">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="input"
      />
      <button className="button" onClick={handleSubmit}>
        Add
      </button>
    </div>
  );
};

export default Input;
