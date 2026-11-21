
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>🌟 Little Explorer</h1>
        <p>Discover, Explore and Learn!</p>
      </header>

      <main className="home-content">
        <h2>Choose Your Adventure</h2>

        <div className="module-grid">
          <Link to="/animal" className="module-card animal-card">
            <div className="module-icon">🐣</div>
            <h2>Animal World</h2>
            <p>Discover hens, eggs and baby chicks!</p>
            <span className="explore-button">Explore →</span>
          </Link>

          <Link to="/space" className="module-card space-card">
            <div className="module-icon">🚀</div>
            <h2>Space Explorer</h2>
            <p>Travel through planets and outer space!</p>
            <span className="explore-button">Explore →</span>
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Home;
