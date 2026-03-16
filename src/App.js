// App.js
import React, { useState } from 'react';
import './App.css';
import './theme-light.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`app ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Home />
      <Footer />
    </div>
  );
}
