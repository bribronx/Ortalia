import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { getUserPlants, waterPlant } from "../api/UserPlantApi";
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from "react-bootstrap";
import MeteoWidget from "../components/MeteoWidget";
import { Sprout, Droplets, CheckCircle2 } from "lucide-react";
import '../App.css';

export default function Home() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [plantsToWater, setPlantsToWater] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [wateringId, setWateringId] = useState(null);

    useEffect(() => {
        let isMounted = true;

        async function fetchPlantsToWater() {
            try {
                const response = await getUserPlants(true);
                if (isMounted) {
                    setPlantsToWater(Array.isArray(response) ? response : []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || "Errore durante il caricamento delle piante.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchPlantsToWater();
        return () => { isMounted = false; };
    }, []);

    async function handleWater(e, plantId) {
        e.stopPropagation();
        setWateringId(plantId);
        setError(null);
        try {
            await waterPlant(plantId);
            setPlantsToWater((prev) => prev.filter((item) => item.plant?.id !== plantId));
        } catch (err) {
            setError(err.message || "Impossibile registrare l'annaffiatura.");
        } finally {
            setWateringId(null);
        }
    }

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
                <Col className="d-flex">
                    <MeteoWidget />
                </Col>
                <Col md={7} lg={8}>
                    <Card className="shadow-sm border-0 rounded-4 h-100">
                        <Card.Body className="p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <Card.Title className="fw-semibold mb-0">
                                    Cosa fare oggi?
                                </Card.Title>
                                {!loading && plantsToWater.length > 0 && (
                                    <Badge bg="danger" pill>
                                        {plantsToWater.length} da bagnare
                                    </Badge>
                                )}
                            </div>

                            {loading ? (
                                <div className="text-center py-4">
                                    <Spinner animation="border" size="sm" variant="success" className="me-2" />
                                    <span className="text-muted small">Controllo le tue piante...</span>
                                </div>
                            ) : error ? (
                                <Alert variant="danger" className="small mb-0">
                                    {error}
                                </Alert>
                            ) : plantsToWater.length === 0 ? (
                                <Alert variant="success" className="border-0 small mb-0 d-flex align-items-center gap-2">
                                    <CheckCircle2 size={18} />
                                    <span>Nessuna annaffiatura necessaria oggi.</span>
                                </Alert>
                            ) : (
                                <div className="d-flex flex-column gap-2">
                                    {plantsToWater.map((item) => {
                                        const plant = item.plant || {};
                                        const isWatering = wateringId === plant.id;
                                        return (
                                            <div
                                                key={item.id}
                                                onClick={() => navigate(`/my-plants/${plant.id}`)}
                                                className="p-3 bg-light rounded-3 d-flex justify-content-between align-items-center gap-3"
                                                style={{ cursor: "pointer" }}
                                            >
                                                <div className="d-flex align-items-center gap-3">
                                                    <img
                                                        src={plant.imageUrl || "/placeholder-plant.png"}
                                                        alt={plant.name || "Pianta"}
                                                        className="rounded-3 object-fit-cover"
                                                        width={48}
                                                        height={48}
                                                    />
                                                    <div>
                                                        <div className="fw-semibold text-success">
                                                            {plant.name || "Pianta"}
                                                        </div>
                                                        <div className="small text-muted">
                                                            Ogni {item.effectiveWateringIntervalDays} giorni
                                                        </div>
                                                    </div>
                                                </div>

                                                <Button
                                                    variant="primary"
                                                    size="sm"
                                                    className="d-flex align-items-center gap-1 flex-shrink-0"
                                                    disabled={isWatering}
                                                    onClick={(e) => handleWater(e, plant.id)}
                                                >
                                                    <Droplets size={15} />
                                                    {isWatering ? "..." : "Annaffia"}
                                                </Button>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
