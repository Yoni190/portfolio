import About from "./components/About"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Projects from "./components/Projects"
import PixelSnow from "./components/PixelSnow"
import { useRef, useMemo, useState, useEffect } from "react"
import { getTranslation } from "./translations"


function App() {
    const [language, setLanguage] = useState(() => {
      try {
        return localStorage.getItem('language') === 'en' ? 'en' : 'ar';
      } catch {
        return 'en';
      }
    });
    const t = (key) => getTranslation(language, key);

    useEffect(() => {
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
      document.title = getTranslation(language, 'title');
      try {
        localStorage.setItem('language', language);
      } catch {
        // The site still works when browser storage is unavailable.
      }
    }, [language]);

    const homeRef = useRef(null);
    const aboutRef = useRef(null);
    const projectsRef = useRef(null);
    const contactRef = useRef(null);

    // Generic scroll function
    const scrollToSection = (ref) => {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    };

    // Memoize mobile detection to avoid checking on every render
    const isMobile = useMemo(() => /Mobi|Android|iPhone/i.test(navigator.userAgent), []);

  return (
    <div>
      {!isMobile && (
        <PixelSnow 
          color="#ffffff"
          flakeSize={0.01}
          minFlakeSize={1.25}
          pixelResolution={190}
          speed={1.25}
          density={0.25}
          direction={125}
          brightness={1}
          depthFade={8}
          farPlane={20}
          gamma={0.4545}
          variant="square"
          className='z-0'
        />
      )}
      


      <div ref={homeRef}>
        <Hero scrollToRef={aboutRef} t={t}/>
      </div>

      <Navbar
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        onHomeClick={() => scrollToSection(homeRef)}
        onAboutClick={() => scrollToSection(aboutRef)}
        onProjectsClick={() => scrollToSection(projectsRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />

      <div ref={aboutRef}>
        <About t={t} />
      </div>

      <div ref={projectsRef}>
        <Projects t={t} />
      </div>

      <div ref={contactRef}>
        <Contact t={t} language={language} />
      </div>

      <Footer t={t} />
    </div>
  )
}

export default App
