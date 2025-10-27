import React from "react";

// Import Styles
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/termsPolicy.css";
// Import Components

import Header from "./Components/Header.jsx";
import Hero from "./Components/Hero.jsx";
import About from "./Components/About.jsx";
import TermsPolicy from "./Components/TermsPolicy.jsx";
function App() {
  return (
    <div className="body">
      <Header />
      <Hero />
      <About />
<TermsPolicy />
    </div>
  );
}

export default App;
