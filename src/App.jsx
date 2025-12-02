import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './components/LandingPage';

const PlaceholderPage = ({ title }) => (
  <div style={{
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f0f0f0',
    color: '#333',
    fontFamily: 'Inter, sans-serif'
  }}>
    <h1>{title}</h1>
    <p>This is a placeholder for the next step.</p>
    <Link to="/" style={{ marginTop: '20px', color: '#007bff' }}>Back to Home</Link>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/know-more" element={<PlaceholderPage title="Know More Page" />} />
        <Route path="/get-started" element={<PlaceholderPage title="Get Started Page" />} />
      </Routes>
    </Router>
  );
}

export default App;
