import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Hero from "./components/Hero"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Contact from "./components/Contact"
import Eduexp from "./components/Eduexp"
import Skill from "./components/Skill"
import Projects from "./components/Projects"


function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,  
      easing: 'ease-in-out', 
    });
  }, []);
  return (
    <div>
      <Header/>
      <Hero/>
      <Eduexp/>
      <Skill/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App