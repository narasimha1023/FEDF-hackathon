import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import PopularImprovements from './components/PopularImprovements'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import Login from './components/Login'
import './index.css'

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Header />
      <Hero onLoginClick={() => setShowLogin(true)} />
      <Stats />
      <Features />
      <HowItWorks />
      <PopularImprovements />
      <Testimonials />
      <CTA onLoginClick={() => setShowLogin(true)} />
      <Footer />
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
    </div>
  )
}

export default App