import React, { useState } from "react";

function App() {
  const foods = ["Pizza", "Burger", "Biryani", "Pasta", "Ice Cream"];

  const [message, setMessage] = useState(
    "Select a food that you love!"
  );

  const handleClick = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div className="container mt-5">
      <h2>My Favorite Foods</h2>

      <ul className="list-group">
        {foods.map((food, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {food}
            <button
              className="btn btn-primary"
              onClick={() => handleClick(food)}
            >
              Love It
            </button>
          </li>
        ))}
      </ul>

      <h4 className="mt-4">{message}</h4>
    </div>
  );
}

export default App;