import React from 'react';
import './App.css';

function App() {
  const foodList = ["Biriyani", "Ice Cream", "Cake", "Mandhi"];

  const handleFoodClick = (foodName) => {
    const displayElement = document.getElementById("message-display");
    if (displayElement) {
      displayElement.innerText = `I love ${foodName}!`;
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Select your favorite food:</h2>
      
      {foodList.map((food, index) => (
        <button 
          key={index} 
          onClick={() => handleFoodClick(food)}
          style={{ margin: '5px' }}
        >
          {food}
        </button>
      ))}

      <hr />

      <p id="message-display" style={{ fontSize: '20px', fontWeight: 'bold' }}>
        Select a food that you love!
      </p>
    </div>
  );
}

export default App;