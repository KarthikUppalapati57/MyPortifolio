
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans leading-relaxed antialiased selection:bg-red-500 selection:text-white">
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto max-w-6xl px-6">
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Credentials />
          <Contact />
        </main>
      </div>
      <AIAssistant />
    </div>
  );
};

export default App;
