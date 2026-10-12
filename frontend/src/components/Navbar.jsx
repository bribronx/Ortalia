import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ortaliaLogo from '../assets/ortalia_logo_nobg.png';
import { Link } from "react-router";

export default function AppNavbar({ children, actions }) {


  return (
    <Navbar expand="xl" bg="body-tertiary" className="border-bottom sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold" style={{ color: '#54e65e' }}>
          <img src={ortaliaLogo} alt="ortaliaLogo" width="30"
            height="30"
            className="d-inline-block align-top" />
          Ortalia
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" />

        <Navbar.Collapse id="main-navbar-nav">

          <Nav className="me-auto my-2 my-xl-0">
            {children}
          </Nav>

          {actions && (
            <div className="d-flex align-items-center gap-2 mt-3 mt-xl-0">
              {actions}
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}