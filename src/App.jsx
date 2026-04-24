import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Collections from './components/Collections'
import Gallery from './components/Gallery'
import CustomOrder from './components/CustomOrder'
import WhyUs from './components/WhyUs'
import Process from './components/Process'
import Shipping from './components/Shipping'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Collections />
      <Gallery />
      <CustomOrder />
      <WhyUs />
      <Process />
      <Shipping />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
