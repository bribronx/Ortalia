import { useAuth } from "../context/AuthContext";
import { Container, Row, Col, Card } from "react-bootstrap";
import MeteoWidget from "../components/MeteoWidget";
import { Sprout } from "lucide-react";
import '../App.css';

export default function Home() {
    const { user } = useAuth();
    return (
        <Container className="py-4">
            <Row className="mb-4">
                <Col>
                    <h2 className="fw-bold text-success-emphasis d-flex align-items-center gap-2">
                        <Sprout className="text-success" size={32} />
                        Bentornato, {user?.username}!
                    </h2>
                    <p className="text-muted">Ecco lo stato del tuo orto smart e le previsioni meteo aggiornate.</p>
                </Col>
            </Row>
            <Row className="g-4">
                <Col md={5} lg={4}>
                    <MeteoWidget />
                </Col>
                <Col md={7} lg={8}>
                    <Card className="shadow-sm border-0 rounded-4 h-100">
                        <Card.Body className="p-4">
                            <Card.Title className="fw-semibold mb-3 d-flex align-items-center gap-2">
                                Cosa fare oggi?
                            </Card.Title>
                            <div className="alert alert-success border-0 small mb-0">

                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
