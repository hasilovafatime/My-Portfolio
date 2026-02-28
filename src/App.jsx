import Hero from "./components/Hero"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Contact from "./components/Contact"
import Eduexp from "./components/Eduexp"
import Skill from "./components/Skill"
import Projects from "./components/Projects"


const App = () => {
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