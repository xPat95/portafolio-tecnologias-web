import Header from './components/Header'
import Hero from './components/Hero'
import Section from './components/Section'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Section title="Estado del portafolio">
          <p>Portafolio inicializado para el curso de Tecnologias Web.</p>
        </Section>
      </main>
      <Footer />
    </div>
  )
}

export default App
