import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import WhyChoose from './components/WhyChoose';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a]">
      <Navigation />
      <Hero />
      <HowItWorks />
      <WhyChoose />
      <ContactForm />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
