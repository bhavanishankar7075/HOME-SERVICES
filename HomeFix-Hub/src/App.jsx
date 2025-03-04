import './assets/styles/global.css';
import HomePage from './pages/HomePage';

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-custom">
        <div className="container">
          <a className="navbar-brand" href="#">
            <img src="/logo.png" alt="HomeFix Hub" width="40" height="40" /> HomeFix Hub
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#book">Book Now</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <HomePage />
    </div>
  );
}

export default App;