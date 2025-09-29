import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './components/navbar.jsx'
import Hero from './components/hero.jsx'
import AboutMe from './components/aboutme.jsx'
import Tools from './components/tools.jsx'
import Projects from './components/project.jsx'
import Contact from './components/contact.jsx';
import Footer from './components/footer.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <div className='container mx-auto'>
      <Hero />
      <div id="about">
        <AboutMe />
      </div>
      <div id="skills">
        <Tools />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <div id ="connect">
        <Contact/>
      </div>
      <App />
    </div>
    <Footer/>
  </StrictMode>,
)
