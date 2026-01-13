import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
// import Home from "./components/Home";
// import About from "./components/About";
// import Contact from "./components/Contact";

const HomePage = lazy(() => import("./components/Home"));
const AboutPage = lazy(() => import("./components/About"));
const ContactPage = lazy(() => import("./components/Contact"));
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<h1>Loading...</h1>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* <Route path="/" element={<Home />} />
        // <Route path="/about" element={<About />} />
        // <Route path="/contact" element={<Contact />} /> */}
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
