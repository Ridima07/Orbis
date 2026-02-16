import React, { useState } from "react";

const MysteryWheel = ({ userPreferences, onResult }) => {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  const spinWheel = async () => {
    setSpinning(true);
    setResult(null);

    try {
      const response = await fetch("/api/destinations/spin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userPreferences),
      });

      const data = await response.json();

      // Simulate spin animation delay
      setTimeout(() => {
        setResult(data.data);
        setSpinning(false);
        if (onResult) onResult(data.data);
      }, 3000);
    } catch (error) {
      console.error("Spin failed:", error);
      setSpinning(false);
    }
  };

  return (
    <div className="mystery-wheel-container">
      {/* Wheel UI rendered from Figma design */}
      <div className={`wheel ${spinning ? "spinning" : ""}`}>
        {/* Wheel segments generated dynamically */}
      </div>

      <button
        onClick={spinWheel}
        disabled={spinning}
        className="spin-button"
      >
        {spinning ? "Finding your destination..." : "SPIN"}
      </button>

      {result && (
        <div className="result-card">
          <h2>Your destination: {result.name}</h2>
          <p>{result.description}</p>
        </div>
      )}
    </div>
  );
};

export default MysteryWheel;
