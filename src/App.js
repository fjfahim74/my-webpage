import React, { useState } from 'react';
import './App.css';
import logo from './logo.png'; // Local logo from src folder

function App() {
  const [nextBus, setNextBus] = useState("");

  const handleCheckBus = () => {
    const buses = [
      "8:00 AM - Buses to Chittagong City",
      "10:30 AM - Buses to Chittagong City",
      "2:00 PM - Buses to Chittagong City",
      "5:00 PM - Buses to Chittagong City",
    ];
    const randomIndex = Math.floor(Math.random() * buses.length);
    setNextBus(buses[randomIndex]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} alt="BAIUST Logo" className="App-logo" />
        <h1>BAIUST Transport</h1>
        <p>Plan your commute with our bus schedule!</p>
      </header>

      <main>
        <button className="check-btn" onClick={handleCheckBus}>
          Check Next Bus
        </button>
        {nextBus && <p className="bus-info">{nextBus}</p>}

        <section className="routes">
          <h2>Available Routes</h2>
          <ul>
            <li>BAIUST ⇄ Chittagong City</li>
            <li>BAIUST ⇄ Agrabad</li>
            <li>BAIUST ⇄ GEC</li>
            <li>BAIUST ⇄ Anderkilla</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
