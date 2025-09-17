import React, { useState } from "react";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [playStyle, setPlayStyle] = useState("");
  const [result, setResult] = useState(null);

  const getRecommendation = async () => {
    const response = await fetch("/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ height, weight, playStyle })
    });
    const data = await response.json();
    setResult(data);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>AllGear Recommender</h1>
      <input placeholder="Height (cm)" value={height} onChange={e => setHeight(e.target.value)} />
      <input placeholder="Weight (kg)" value={weight} onChange={e => setWeight(e.target.value)} />
      <input placeholder="Play Style" value={playStyle} onChange={e => setPlayStyle(e.target.value)} />
      <button onClick={getRecommendation}>Get Recommendation</button>

      {result && (
        <div>
          <h2>Recommendation</h2>
          <p>Skis: {result.skis}</p>
          <p>Boots: {result.boots}</p>
          <p>{result.reasoning}</p>
        </div>
      )}
    </div>
  );
}

export default App;
