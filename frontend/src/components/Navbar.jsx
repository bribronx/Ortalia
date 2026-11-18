import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ortaliaLogo from '../assets/ortalia_logo_nobg.png';
import { Link } from "react-router";

export default function AppNavbar({ children, actions, brandTo = "/" }) {
  return (
    <Navbar expand="xl" bg="body-tertiary" className="border-bottom sticky-top">
      <Container>
        <Navbar.Brand
          as={Link}
          to={brandTo}
          className="fw-bold d-flex align-items-center"
          style={{ color: '#54e65e', minWidth: '160px' }}
        >
          <img
            src={ortaliaLogo}
            alt="ortaliaLogo"
            width="30"
            height="30"
            className="d-inline-block align-top me-2"
          />
          Ortalia
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" />

        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="mx-auto my-2 my-xl-0 d-flex align-items-center justify-content-center gap-3">
            {children}
          </Nav>

          {actions && (
            <div
              className="d-flex align-items-center justify-content-center justify-content-xl-end gap-2 mt-3 mt-xl-0"
              style={{ minWidth: '160px' }}
            >
              {actions}
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}