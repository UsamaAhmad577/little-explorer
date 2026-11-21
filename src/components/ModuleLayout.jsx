
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ModuleLayout({ title, children }) {
  const navigate = useNavigate();
  const [soundOn, setSoundOn] = useState(true);

  return (
    <div className="module-layout">
      <header className="module-toolbar">
        <button
          className="toolbar-button"
          onClick={() => navigate("/")}
        >
          ← Home
        </button>

        <h2>{title}</h2>

        <button
          className="toolbar-button"
          onClick={() => setSoundOn(!soundOn)}
        >
          {soundOn ? "🔊 Sound On" : "🔇 Sound Off"}
        </button>
      </header>

      <div className="progress-section">
        <span>Adventure Progress</span>
        <span>0%</span>

        <div className="progress-track">
          <div className="progress-fill"></div>
        </div>
      </div>

      <main className="module-content">
        {children}
      </main>
    </div>
  );
}

export default ModuleLayout;
