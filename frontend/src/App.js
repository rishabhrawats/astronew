import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "./components/sections/Navigation";
import Hero from "./components/sections/Hero";
import FeaturedIn from "./components/sections/FeaturedIn";
import Problem from "./components/sections/Problem";
import Positioning from "./components/sections/Positioning";
import Services from "./components/sections/Services";
import Process from "./components/sections/Process";
import Testimonials from "./components/sections/Testimonials";
import Insights from "./components/sections/Insights";
import About from "./components/sections/About";
import FinalCTA from "./components/sections/FinalCTA";
import Footer from "./components/sections/Footer";

function HomePage() {
  return (
    <div data-testid="home-page" className="App grain relative">
      <Navigation />
      <main className="relative z-[2]">
        <Hero />
        <FeaturedIn />
        <Problem />
        <Positioning />
        <Services />
        <Process />
        <Testimonials />
        <Insights />
        <About />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
