import styled, { ThemeProvider } from "styled-components";
import { motion, useScroll } from "framer-motion";
import { portfolio } from "./components/Themes";
import GlobalStyle from "./globalStyles";

import Navbar from "./components/portfolio/Navbar";
import Hero from "./components/portfolio/Hero";
import About from "./components/portfolio/About";
import Experience from "./components/portfolio/Experience";
import Skills from "./components/portfolio/Skills";
import Projects from "./components/portfolio/Projects";
import Contact from "./components/portfolio/Contact";

const Progress = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  transform-origin: 0%;
  background: ${portfolio.gradient};
  z-index: 100;
`;

function App() {
  const { scrollYProgress } = useScroll();

  return (
    <ThemeProvider theme={portfolio}>
      <GlobalStyle />
      <Progress style={{ scaleX: scrollYProgress }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </ThemeProvider>
  );
}

export default App;
