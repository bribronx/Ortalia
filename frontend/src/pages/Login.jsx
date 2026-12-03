import ortaliaLogo from '../assets/ortalia_logo_nobg.png';
import {login} from '../api/AuthApi';
import {useState} from "react";
import {useNavigate, NavLink} from "react-router";
import {Button, Card, Col, Container, Form, Row, Alert, Spinner} from "react-bootstrap";
import {useAuth} from "../context/AuthContext.jsx";
import { ArrowLeft } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const { setUser } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        try {
            setLoading(true);
            const response = await login(email, password);
            setUser(response);
            setSuccess(true);
            setTimeout(() => {
                navigate('/home');
            }, 2000);
        } catch (error) {
            setError('Credenziali non valide');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center background-gradient">
            <Container>
                <Button
                    variant="link"
                    className="text-decoration-none text-success fw-semibold px-0 mb-3 d-inline-flex align-items-center gap-2"
                    onClick={() => navigate('/')}
                >
                    <ArrowLeft size={18} />
                    Torna indietro
                </Button>
                <Row className="justify-content-center">
                    <Col md={5} className={"mx-auto"}>
                        <Card className="shadow rounded-5">
                            <Card.Body className="p-4 p-md-5 text-center">
                                <img
                                    src={ortaliaLogo}
                                    alt="Ortalia Logo"
                                    className="mb-3 mx-auto d-block rounded-circle"
                                    width={60}
                                    height={60}
                                />
                                <Card.Title as="h2" className="fw-bold mb-1 text-success-emphasis">Bentornato su Ortalia</Card.Title>
                                <Card.Text className="text-muted small mb-4">Accedi al tuo orto smart</Card.Text>
                                {error && (
                                    <Alert variant="danger" className="text-start py-2 small">
                                        {error}
                                    </Alert>
                                )}
                                {success && (
                                    <Alert variant="success" className="text-start py-2 small">
                                        Accesso effettuato con successo! Reindirizzamento...
                                    </Alert>
                                )}
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3 text-start" controlId="formEmail">
                                        <Form.Label className="text-white-75" column={true}>Email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="Email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3 text-start" controlId="formPassword">
                                        <Form.Label className="text-white-75" column={true}>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </Form.Group>

                                    <Button
                                        variant="outline-success"
                                        type="submit"
                                        className="w-100 rounded-pill py-2 mb-3"
                                        disabled={loading}
                                    >
                                        {loading ? (<>
                                            <Spinner animation="border" size="sm" className="me-2" />
                                            Accesso in corso...
                                        </>) : (
                                            'Accedi'
                                        )}
                                    </Button>
                                </Form>

                                <p className="small mb-0">
                                    Non hai un account?{' '}
                                    <NavLink to="/register" className="text-decoration-none fw-semibold" style={{ color:'#3baa54' }}>
                                        Registrati
                                    </NavLink>
                                </p>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

