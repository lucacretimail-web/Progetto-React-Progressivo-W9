import { Container, Nav as BootstrapNav, Navbar } from 'react-bootstrap'

// Nav: barra scura con il logo e i link
function Nav() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
        <BootstrapNav className="me-auto">
          <BootstrapNav.Link href="#">Home</BootstrapNav.Link>
          <BootstrapNav.Link href="#">About</BootstrapNav.Link>
          <BootstrapNav.Link href="#">Browse</BootstrapNav.Link>
        </BootstrapNav>
      </Container>
    </Navbar>
  )
}

export default Nav
