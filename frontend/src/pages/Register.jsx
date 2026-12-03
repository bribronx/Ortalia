import ortaliaLogo from '../assets/ortalia_logo_nobg.png';
import {register} from '../api/AuthApi';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { ArrowLeft } from 'lucide-react';

export default function Register() {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);

        try {
            setLoading(true);
            const response = await register(username, email, password);
            console.log('Registration successful:', response);
            setSuccess(true);
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        } catch (err) {
            console.error('Registration failed:', err);
            setError( 'Registrazione fallita');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={"min-vh-100 d-flex align-items-center justify-content-center background-gradient"}>
            <Container>
                <Button
                    variant="link"
                    className="text-decoration-none text-success fw-semibold px-0 mb-3 d-inline-flex align-items-center gap-2"
                    onClick={() => navigate('/')}
                >
                    <ArrowLeft size={18} />
                    Torna indietro
                </Button>
                <Row className={"justify-content-center"}>
                    <Col md={6} className="mx-auto">
                        <Card className="shadow rounded-5">
                            <Card.Body className="p-4 p-md-5 text-center">
                                <img
                                    src={ortaliaLogo}
                                    alt="Ortalia Logo"
                                    className="mb-3 mx-auto d-block rounded-circle"
                                    width={60}
                                    height={60}
                                />
                                <Card.Title as="h2" className="fw-bold mb-1 text-success-emphasis">Registrati su Ortalia</Card.Title>
                                <Card.Text className="text-muted small mb-4">Crea il tuo account per accedere al tuo orto smart</Card.Text>
                                {error && (
                                    <Alert variant="danger" className="text-start py-2 small">
                                        {error}
                                    </Alert>
                                )}
                                {success && (
                                    <Alert variant="success" className="text-start py-2 small">
                                        Registrazione completata con successo! Reindirizzamento...
                                    </Alert>
                                )}
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3 text-start" controlId="formBasicUsername">
                                        <Form.Label column={true}>Nome utente</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Nome utente"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3 text-start" controlId="formBasicEmail">
                                        <Form.Label column={true}>Inserisci la tua email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="Email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3 text-start" controlId="formBasicPassword">
                                        <Form.Label column={true}>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </Form.Group>

                                    <Button variant="outline-success" type="submit" className="w-100 rounded-pill py-2 mb-3" disabled={loading}>
                                        {loading ? (
                                            <>
                                                <Spinner animation="border" size="sm" className="me-2" />
                                                Registrazione in corso...
                                            </>
                                        ) : (
                                            'Registrati'
                                        )}
                                    </Button>
                                </Form>
                                <p className="small mb-0">
                                    Hai già un account?{' '}
                                    <NavLink to="/login" className="text-decoration-none fw-semibold" style={{ color: '#3baa54' }}>
                                        Accedi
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