import { Container, Row, Col, Card } from "react-bootstrap";
import { Sprout } from "lucide-react";

export default function Plants() {
    return (
        <Container className="py-4">
            <Row className="mb-4">
                <Col>
                    <h2 className="fw-bold text-success-emphasis d-flex align-items-center gap-2">
                        <Sprout className="text-success" size={32} />
                        Piante
                    </h2>
                    <p className="text-muted">Esplora e gestisci le tue piante coltivate nell'orto.</p>
                </Col>
            </Row>
            <Card className="shadow-sm border-0 rounded-4">
                <Card.Body className="p-4 text-center text-muted">
                    <Sprout size={48} className="text-success mb-3 opacity-50" />

                </Card.Body>
            </Card>
        </Container>
    );
}
