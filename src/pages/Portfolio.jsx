import React from 'react';
import Navbar from '../components/Navbar';
import Background from '../components/Background';
import XRayScanner from '../components/XRayScanner';
import Home from './Home';
import Skills from './Skills';
import Projects from './Projects';
import Contact from './Contact';

function Portfolio() {
  return (
    <div className="single-page-app">
      <Background />
      <XRayScanner />
      <Navbar />
      <main className="main-content">
        <Home />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
    </div>
  );
}

export default Portfolio;
