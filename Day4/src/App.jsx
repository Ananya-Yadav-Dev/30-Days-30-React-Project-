import { useState } from "react";
import "./App.css";

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`app ${isDark ? "dark" : "light"}`}>
      <h1>{isDark ? "Dark Mode" : "Light Mode"}</h1>
      <p>Click the toggle to switch Mode</p>

      <div
        className={`toggle ${isDark ? "toggle-dark" : ""}`}
        onClick={() => setIsDark(!isDark)}
      >
        <div className="circle">
          {isDark ? "🌙" : "☀️"}
        </div>
      </div>
    </div>
  );
}

export default App;
