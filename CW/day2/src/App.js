import React, { useState } from 'react';
import './App.css';

function App() {
  const name = "Alex";
  const age = 22;
  const isStudent = true;

  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  const hobbyListItems = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyListItems.push(<li key={`for-${i}`}>{favoriteHobbies[i]}</li>);
  }

  const [headerColor, setHeaderColor] = useState("transparent");

  const showEnthusiasm = () => {
    const messageElement = document.getElementById("enthusiasm-msg");
    if (messageElement) {
      messageElement.innerText = "Hello from React! I love my hobbies!";
    }
    
    setHeaderColor("lightblue");
  };

  return (
    <div className="container mt-5">
      <h1 style={{ backgroundColor: headerColor, padding: '10px', borderRadius: '8px' }}>
        My Profile
      </h1>

      <div className="card shadow-sm mb-4" style={{ width: '18rem' }}>
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text"><strong>Age:</strong> {age}</p>
          <p className="card-text">
            <strong>Student:</strong> {isStudent ? "true" : "false"}
          </p>
        </div>
      </div>

      <div className="row">
        {/* List using For Loop */}
        <div className="col-md-6">
          <h3>Hobbies (For Loop)</h3>
          <ul>{hobbyListItems}</ul>
        </div>

        <div className="col-md-6">
          <h3>Hobbies (Map Method)</h3>
          <ul>
            {favoriteHobbies.map((hobby, index) => (
              <li key={`map-${index}`}>{hobby}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4">
        <button className="btn btn-primary" onClick={showEnthusiasm}>
          Show Enthusiasm
        </button>
        <p id="enthusiasm-msg" className="mt-3 fw-bold">
          Click the button to see my enthusiasm!
        </p>
      </div>
    </div>
  );
}

export default App;