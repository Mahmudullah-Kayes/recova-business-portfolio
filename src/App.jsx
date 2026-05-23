// src/App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Devices from "./components/Devices";
import WhyChoose from "./components/WhyChoose";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-gray-900 font-['Source_Sans_3']">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Services />
        <Devices />
        <WhyChoose />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}