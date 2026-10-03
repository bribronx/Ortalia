import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ortaliaLogo from '../assets/ortalia_logo_nobg.png';

export default function AppNavbar() {
    return (
        <Navbar expand="xl" bg="body-tertiary" className="border-bottom sticky-top">
            <Container>
                <Navbar.Brand href="#home" className="fw-bold" style={{ color: '#54e65e' }}>
                    <img src={ortaliaLogo} alt="ortaliaLogo" width="30"
                         height="30"
                         className="d-inline-block align-top" />
                    Ortalia
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="main-navbar-nav" />

                <Navbar.Collapse id="main-navbar-nav">

                    <Nav className="me-auto my-2 my-xl-0">
                        <Nav.Link href="#home" active>Home</Nav.Link>
                        <Nav.Link href="#features">Funzionalità</Nav.Link>
                        <Nav.Link href="#pricing">Piante</Nav.Link>

                    </Nav>

                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}