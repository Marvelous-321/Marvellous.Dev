import { useEffect, useState } from "react";
import{BrowserRouter, Routes, Route} from 'react-router-dom';

import SplashScreen from "./components/SplashScreen";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Journey from "./components/Journey";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";



function App() { 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 8000); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }
  return(
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route
      path="/"
      element={
        <>
        <Hero/>
        <About/>
        <Journey/>
        <Skills/>
        <Experience/>
        <Projects/>
        <Testimonials/>
        <Services/>
        <Footer/>
        


       
       
        </>
      }
      />
      
      
      

      <Route
      path="/Contact"
      element={
        <>
        <Contact/>
        <Footer/>
        
        </>
     
       }
      />
      
     
    </Routes>
    </BrowserRouter>
  );
  
}

export default App;