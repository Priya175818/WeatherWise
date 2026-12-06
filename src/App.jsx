
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/01-home.jsx";
import About from "./pages/02-about.jsx";
import Contact from "./pages/03-contact.jsx";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© 2026 WeatherWise. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
