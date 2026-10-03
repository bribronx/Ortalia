import AppNavbar from "./components/Navbar.jsx";
import './App.css'
import Container from "react-bootstrap/Container";


function App() {

    return (
        <>
            <AppNavbar />
            <div className="min-vh-100 d-flex align-items-baseline text-white background-gradient ">
                <Container className="text-center p-5">
                    <h1 className="fw-bold" style={{color:"black"}}>Benvenuto su Ortalia</h1>
                    <h2 className="text-success-emphasis">Il tuo orto smart</h2>
                    <div className="text-secondary">
                        Ortalia è uno strumento che ti aiuterà nella gestione del tuo orto
                        casalingo
                    </div>
                </Container>
            </div>
        </>
    )
}

export default App
