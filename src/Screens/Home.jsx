
import "./Home.css";

function Home({ onLogout }) {
  return (
    <div className="home-page">

      <nav className="home-navbar">
        <h2>My Society</h2>
        <button
          onClick={onLogout}
        >
          Sign Out
        </button>
      </nav>

      <div className="home-content">
        <h1>Welcome Home!</h1>

        <p>
          Welcome to your Society Management Portal.
        </p>

        <div className="home-cards">
          <div className="home-card">
            <h3>Residents</h3>
            <p>Manage resident information.</p>
          </div>

          <div className="home-card">
            <h3>Visitors</h3>
            <p>View and manage visitor details.</p>
          </div>

          <div className="home-card">
            <h3>Maintenance</h3>
            <p>Check your maintenance details.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
