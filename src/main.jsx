import React from "react";
import ReactDOM from "react-dom/client";

const App = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>April Reorder Call Tracker</h1>
      <p>The app is working ✅</p>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);