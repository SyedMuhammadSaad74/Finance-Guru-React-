import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import landingPageData from './constants/webData'
import Header from './components/Header'
import Hero from './components/Hero'
import Testinomail from './components/Testinomial'
import Footer from './components/Footer'
import Features from './components/Feature'

function App() {
  const { header, hero, features, testimonials , footer } = landingPageData;
  console.log(landingPageData, "landing page Data")

  return (
    <div className="App">
      {/* HEADER */}
      <Header header={header} />

      {/* HERO */}
      <Hero hero={hero} />


      {/* FEATURES */}
      <Features features={features}/>

      {/* TESTINOMIAL */}
      <Testinomail testimonials={testimonials} />

      {/* FOOTER       */}
      <Footer header={header} />



    </div>
  )
}

export default App




