import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import mainBG from "./assets/General/main-static-background.png";

// Global Layout Components (uncomment as PRs are merged into staging)
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";       

// Pages (uncomment as PRs are merged into staging)
// import Home from "./pages/Home";                // #9  (Hero, Stats, Become a Member, Partners)
// import About from "./pages/About";              // #12 (Summary, Mission, Vision, Core Value)
// import Community from "./pages/Community";      // #11 (Tabs: Officers, Advisers, Alumni)
// import OurWork from "./pages/OurWork";          // #13 (Tabs: Tech Week, Seminars & Workshops, Competitions, Projects)
// import Contact from "./pages/Contact";          // #10 (Mascot, Socials, Form, UP Manila Address)

// Scrolls to the top whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="min-h-screen flex flex-col relative overflow-x-clip">
        {/* BG - static so fixed, overflow-x-clip to avoid scrollbar if may di nagkasya*/}
        <div className="pointer-events-none fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-85" style={{backgroundImage: `url(${mainBG})`}} />

        {/* Top white glow behinds navbar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-linear-to-b from-white via-white/70 to-transparent"/>
        
        <Navbar />

        <main className="flex-1">
          <Routes>
            {/* Replace null with the actual page components once PRs are merged */}
            <Route path="/" element={null} />            {/* -> <Home /> */}
            <Route path="/about" element={null} />       {/* -> <About /> */}
            <Route path="/community" element={null} />   {/* -> <Community /> */}
            <Route path="/our-work" element={null} />    {/* -> <OurWork /> */}
            <Route path="/contact" element={null} />     {/* -> <Contact /> */}
            <Route path="*" element={null} />            {/* -> 404 Not Found component */}
          </Routes>
        </main>

        {/* Bottom white glow blends behond footer */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-96 bg-linear-to-t from-white/90 via-white/50 to-transparent"/>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
