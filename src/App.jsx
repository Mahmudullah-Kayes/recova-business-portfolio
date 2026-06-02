// src/App.jsx
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Services from "./Components/Services";
import Devices from "./Components/Devices";
import WhyChoose from "./Components/WhyChoose";
import Process from "./Components/Process";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import WhatsAppWidget from "./Components/WhatsAppWidget";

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