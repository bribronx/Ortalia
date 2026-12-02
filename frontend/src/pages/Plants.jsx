import { Container, Row, Col, Spinner } from "react-bootstrap";
import { Sprout } from "lucide-react";
import { useEffect, useState } from "react";
import { getAllPlants } from "../api/PlantApi.js";
import PlantCard from "../components/PlantCard.jsx";

export default function Plants() {
    const [plants, setPlants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchPlants() {
            try {
                const response = await getAllPlants();
                if (Array.isArray(response)) {
                    setPlants(response);
                } else {
                    setPlants([]);
                }
            } catch (err) {
                console.error("Errore durante il recupero delle piante:", err);
                setError(err.message || "Errore durante il recupero delle piante.");
            } finally {
                setLoading(false);
            }
        }

        fetchPlants();
    }, []);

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

            {loading ? (
                <div className="text-center py-5">
                    <Spinner animation="border" variant="success" />
                    <p className="text-muted mt-2">Caricamento delle piante in corso...</p>
                </div>
            ) : error ? (
                <div className="alert alert-danger">{error}</div>
            ) : plants.length > 0 ? (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {plants.map((plant) => (
                        <Col key={plant.id}>
                            <PlantCard
                                plant={plant}
                            />
                        </Col>
                    ))}
                </Row>
            ) : (
                <p className="text-muted">Non ci sono piante da mostrare.</p>
            )}
        </Container>
    );
}
