import React from 'react';
import Header from './component/header';
import Hero from './component/hero';
import About from './component/about';
import Skills from './component/skills';
import Projects from './component/projects';
import Contact from './component/contact';
import Footer from './component/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;