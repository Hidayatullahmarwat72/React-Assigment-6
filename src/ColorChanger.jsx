import { useState } from "react";

export default function ColorChanger() {
  const [color, setColor] = useState("white");

  const changeColor = (newColor) => {
    setColor(newColor);
  };

  const resetColor = () => {
    setColor("white");
  };

  const randomColor = () => {
    const colors = ["red", "blue", "green", "yellow", "purple", "orange"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setColor(random);
  };

  return (
    <div className="card" style={{ backgroundColor: color }}>
      <h2>Change Background Color</h2>

      <p>Current Color: {color}</p>

      <div className="btn-group">
        <button onClick={() => changeColor("red")}>Red</button>
        <button onClick={() => changeColor("blue")}>Blue</button>
        <button onClick={() => changeColor("green")}>Green</button>
        <button onClick={resetColor}>Reset</button>
        <button onClick={randomColor}>Random Color</button>
      </div>
    </div>
  );
}