import { useState } from "react";

export default function ClickTracker() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  const handleActionClick = (type) => {
    setCount(count + 1);
    console.log(type + " clicked");
  };

  return (
    <div className="card">
      <h2>Button Click Count: {count}</h2>

      <button onClick={handleClick}>Click Me</button>

      <div className="btn-group">
        <button onClick={() => handleActionClick("Like")}>Like</button>
        <button onClick={() => handleActionClick("Share")}>Share</button>
        <button onClick={() => handleActionClick("Subscribe")}>Subscribe</button>
      </div>
    </div>
  );
}