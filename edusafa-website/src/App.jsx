import Hero from './components/Hero';
import About from './components/About';
import Challenges from './components/Challenges';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen font-sans">
      <Hero />
      <About />
      <Challenges />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
