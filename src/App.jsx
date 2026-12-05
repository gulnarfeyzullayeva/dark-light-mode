import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [mode, setMode] = useState(() => {
    return Number(localStorage.getItem("mode")) || 0;
  });

  const handleMode = () => {
    if (mode === 0) {
      setMode(1);
    } else {
      setMode(0);
    }
  };

  useEffect(() => {
    localStorage.setItem("mode", mode);

    if (mode === 0) {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    } else {
      document.body.style.backgroundColor = "black";
      document.body.style.color = "white";
    }
  }, [mode]);

  return (
    <div>
      <h1>{mode === 0 ? "Light Mode" : "Dark Mode"}</h1>
      <button onClick={handleMode}>
        {mode === 0 ? "Dark Mode" : "Light Mode"}
      </button>
    </div>
  );
}

export default App;
