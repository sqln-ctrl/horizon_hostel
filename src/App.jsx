import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Location from "./components/Location";
import Facilities from "./components/Facilities";
import Rooms from "./components/Rooms";
import Mess from "./components/Mess";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function App() {
  return (
    <div className="min-h-screen bg-white text-text-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Location />
        <Facilities />
        <Rooms />
        <Mess />
        <WhyChooseUs />
        <Gallery />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
