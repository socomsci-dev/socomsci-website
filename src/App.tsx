import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

// Global Layout Components (uncomment as PRs are merged into staging)
// import Navbar from "./components/Navbar";       // #6
// import Footer from "./components/Footer";       // #6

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

      {/* Outer shell: adjust for responsive layout across mobile, tablet, and desktop views; keeps Footer at the bottom */}
      {/* Steph will adjust this. */}
      <div className="min-h-screen flex flex-col">
        {/* Uncomment once Navbar PR is merged */}
        {/* <Navbar /> */}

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

        {/* Uncomment once Footer PR is merged */}
        {/* <Footer /> */}
      </div>
    </BrowserRouter>
  );
}

export default App;