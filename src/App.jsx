import { Container } from 'react-bootstrap'
import Nav from './components/Nav.jsx'
import Welcome from './components/Welcome.jsx'
import Books from './components/Books.jsx'
import Footer from './components/Footer.jsx'

// App: la pagina EpiBooks
function App() {
  return (
    <>
      <Nav />
      <Container className="mb-4">
        <Welcome />
        <main>
          <Books />
        </main>
      </Container>
      <Footer />
    </>
  )
}

export default App
