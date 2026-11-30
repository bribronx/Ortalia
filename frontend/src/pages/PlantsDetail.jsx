import { useParams, useNavigate } from "react-router";
import { useState, useEffect, useCallback } from "react";
import { getPlantById } from "../api/PlantApi.js";
import { Card, Container, Image, Button, Spinner, Row, Col, Alert, Badge } from "react-bootstrap";
import { ArrowLeft, Leaf, Droplets, LineDotTopVertical, Thermometer, Sunset, Ruler, Box, CalendarDays, Flower2, Apple, Trash2, Plus } from "lucide-react";
import WaveDivider from "../components/WaveDivider.jsx";
import { addUserPlant, getUserPlantById, deleteUserPlant } from "../api/UserPlantApi.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function PlantsDetail() {
    const { id } = useParams();
    const [plant, setPlant] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [isInGarden, setIsInGarden] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();

    // Carica la pianta (una volta per id)
    useEffect(() => {
        let cancelled = false;
        async function fetchPlant() {
            setLoading(true);
            try {
                const response = await getPlantById(id);
                if (!cancelled && response) setPlant(response);
            } catch (err) {
                if (!cancelled) setError(err.message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        fetchPlant();
        return () => { cancelled = true; };
    }, [id]);

    // Controlla ownership: riparte quando l'utente viene caricato
    useEffect(() => {
        if (!user) {
            setIsInGarden(false);
            return;
        }
        let cancelled = false;
        getUserPlantById(id)
            .then(() => { if (!cancelled) setIsInGarden(true); })
            .catch(() => { if (!cancelled) setIsInGarden(false); });
        return () => { cancelled = true; };
    }, [id, user]);

    async function handleAddUserPlant() {
        if (!plant || actionLoading) return;
        setActionLoading(true);
        setError(null);
        try {
            await addUserPlant(plant.id);
            setIsInGarden(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    async function handleRemoveUserPlant() {
        if (!plant || actionLoading) return;
        setActionLoading(true);
        setError(null);
        try {
            await deleteUserPlant(plant.id);
            setIsInGarden(false);
        } catch (err) {
            setError(err.message);
        } finally {
            setActionLoading(false);
        }
    }

    return (
        <>
            <Container>
                <Button
                    variant="link"
                    className="text-decoration-none text-success fw-semibold px-0 mb-3 d-inline-flex align-items-center gap-2"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft size={18} />
                    Torna indietro
                </Button>
            </Container>

            {loading && (
                <>
                    <Spinner animation="border" variant="primary" className="mb-4 mx-auto" />
                    <p className="text-muted text-center">Caricamento pianta...</p>
                </>
            )}

            {error && (
                <Alert variant="danger" className="mb-4 shadow-sm">
                    <strong>Errore:</strong> {error}
                </Alert>
            )}

            {!loading && !error && plant && (
                <>
                    <Container>
                        <Card className="shadow-lg border-0 rounded-3 mb-4 overflow-hidden h-100">
                            <Row className="g-0">
                                <Col md={5}>
                                    <Image
                                        src={plant?.imageUrl || "https://via.placeholder.com/400x300?text=No+Image"}
                                        fluid
                                        className="w-100 h-100"
                                        style={{ minHeight: '320px', maxHeight: '420px', objectFit: 'cover' }}
                                    />
                                </Col>
                                <Col md={7} className="d-flex align-items-center">
                                    <div className="p-4 p-lg-5 w-100">
                                        <div className="mb-3">
                                            <h2 className="fw-bold text-success display-6 mb-1">{plant?.name}</h2>
                                            <h5 className="text-muted fst-italic mb-3">{plant?.scientificName}</h5>
                                            {plant?.family && (
                                                <div className="d-flex align-items-center gap-2 mb-2">
                                                    <span className="text-muted small fw-semibold">Famiglia:</span>
                                                    <Badge bg="success" pill className="px-3 py-2">
                                                        {plant.family}
                                                    </Badge>
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4">
                                            <p className="text-secondary mb-1 small text-uppercase fw-bold">Descrizione</p>
                                            <p className="lead fs-6 text-body-secondary mb-0">{plant?.description || "Nessuna descrizione disponibile."}</p>
                                        </div>

                                        <div className="pt-3 border-top">
                                            <span className="text-muted small d-inline-flex align-items-center gap-2">
                                                <LineDotTopVertical size={18} className="text-success" />
                                                <strong>Habitat:</strong> {plant?.habitat || "Non disponibile"}
                                            </span>
                                        </div>
                                        <div className="d-grid mt-4">
                                            {actionLoading ? (
                                                <Button variant="outline-secondary" size="lg" disabled className="d-flex align-items-center justify-content-center gap-2">
                                                    <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" />
                                                    {isInGarden != null ? "Rimozione in corso..." : "Aggiunta in corso..."}
                                                </Button>
                                            ) : isInGarden ? (
                                                <Button
                                                    variant="outline-danger"
                                                    size="lg"
                                                    className="shadow-sm d-flex align-items-center justify-content-center gap-2"
                                                    onClick={handleRemoveUserPlant}
                                                >
                                                    <Trash2 size={18} />
                                                    Rimuovi dal mio orto
                                                </Button>
                                            ) : (
                                                <Button
                                                    variant="success"
                                                    size="lg"
                                                    className="shadow-lg d-flex align-items-center justify-content-center gap-2"
                                                    onClick={handleAddUserPlant}
                                                >
                                                    <Plus size={18} />
                                                    Aggiungi al mio orto
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card>
                    </Container>

                    <Container className="mt-5 mb-5">
                        <h3 className="fw-bold text-success mb-4 d-flex align-items-center gap-2">
                            <Leaf size={26} />
                            Esigenze della pianta
                        </h3>

                        <Row xs={1} sm={2} lg={4} className="g-4">
                            <Col>
                                <Card className="h-100 border-0 shadow-sm rounded-3">
                                    <Card.Body className="p-4 text-center d-flex flex-column align-items-center justify-content-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Thermometer size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Temperatura</h5>
                                        <p className="text-muted small mb-0">{`Tra ${plant?.temperatureRequirements?.lowerEndpoint || 15} e ${plant?.temperatureRequirements?.upperEndpoint || 30} °C`}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col>
                                <Card className="h-100 border-0 shadow-sm rounded-3">
                                    <Card.Body className="p-4 text-center d-flex flex-column align-items-center justify-content-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Box size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Terreno</h5>
                                        <p className="text-muted small mb-0">{plant?.soilType || "Non specificato"}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col>
                                <Card className="h-100 border-0 shadow-sm rounded-3">
                                    <Card.Body className="p-4 text-center d-flex flex-column align-items-center justify-content-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Sunset size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Luce</h5>
                                        <p className="text-muted small mb-0">{plant?.sunlightRequirements || "Non specificato"}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col>
                                <Card className="h-100 border-0 shadow-sm rounded-3">
                                    <Card.Body className="p-4 text-center d-flex flex-column align-items-center justify-content-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Ruler size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Altezza</h5>
                                        <p className="text-muted small mb-0">{plant?.height?.lowerEndpoint ? `${plant?.height.lowerEndpoint} - ${plant?.height.upperEndpoint} cm` : "Non disponibile"}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </Container>

                    <WaveDivider />

                    <Container className="mt-5 ">
                        <h3 className="fw-bold text-success mb-4 d-flex align-items-center gap-2">
                            <Leaf size={26} />
                            Cura della pianta
                        </h3>
                        <Row xs={1} md={2} className="g-4">
                            <Col>
                                <Card className="h-100 border-0 shadow-sm rounded-3">
                                    <Card.Body className="p-4 text-center d-flex flex-column align-items-center justify-content-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Leaf size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Controlli</h5>
                                        <p className="text-muted small mb-0">{plant?.pestControlMethods || "Non specificato"}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col>
                                <Card className="h-100 border-0 shadow-sm rounded-3">
                                    <Card.Body className="p-4 text-center d-flex flex-column align-items-center justify-content-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Droplets size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Irrigazione</h5>
                                        <p className="text-muted small mb-0">{`Ogni ${plant?.defaultWateringIntervalDays || 7} giorni`}</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </Container>

                    <Container className="py-5 mt-4">
                        <h3 className="fw-bold text-success mb-4 d-flex align-items-center gap-2">
                            <CalendarDays size={26} />
                            Periodi
                        </h3>
                        <div className="main-timeline">
                            <div className="timeline left">
                                <Card className="border-0 shadow-sm rounded-3 overflow-hidden">
                                    <div className="bg-success bg-opacity-10 px-4 py-2 d-flex justify-content-between align-items-center border-bottom border-success border-opacity-25">
                                        <span className="text-success fw-semibold small text-uppercase">Fase 1</span>
                                        <Badge bg="success" pill>Semina</Badge>
                                    </div>
                                    <Card.Body className="p-4 text-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <CalendarDays size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Periodo di semina</h5>
                                        <p className="text-muted small mb-3">Momento ideale per piantare i semi nel terreno.</p>
                                        <Badge bg="light" text="dark" className="border px-3 py-2 fs-6 fw-normal">
                                            {plant?.sowingPeriod?.lowerEndpoint && plant?.sowingPeriod?.upperEndpoint
                                                ? `Da ${new Date(plant.sowingPeriod.lowerEndpoint).toLocaleDateString("it-IT")} a ${new Date(plant.sowingPeriod.upperEndpoint).toLocaleDateString("it-IT")}`
                                                : "Non specificato"}
                                        </Badge>
                                    </Card.Body>
                                </Card>
                            </div>
                            <div className="timeline right">
                                <Card className="border-0 shadow-sm rounded-3 overflow-hidden">
                                    <div className="bg-success bg-opacity-10 px-4 py-2 d-flex justify-content-between align-items-center border-bottom border-success border-opacity-25">
                                        <span className="text-success fw-semibold small text-uppercase">Fase 2</span>
                                        <Badge bg="success" pill>Fioritura</Badge>
                                    </div>
                                    <Card.Body className="p-4 text-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Flower2 size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Periodo di fioritura</h5>
                                        <p className="text-muted small mb-3">Fase in cui la pianta sviluppa i fiori.</p>
                                        <Badge bg="light" text="dark" className="border px-3 py-2 fs-6 fw-normal">
                                            {plant?.floweringPeriod?.lowerEndpoint && plant?.floweringPeriod?.upperEndpoint
                                                ? `Da ${new Date(plant.floweringPeriod.lowerEndpoint).toLocaleDateString("it-IT")} a ${new Date(plant.floweringPeriod.upperEndpoint).toLocaleDateString("it-IT")}`
                                                : "Non specificato"}
                                        </Badge>
                                    </Card.Body>
                                </Card>
                            </div>
                            <div className="timeline left">
                                <Card className="border-0 shadow-sm rounded-3 overflow-hidden">
                                    <div className="bg-success bg-opacity-10 px-4 py-2 d-flex justify-content-between align-items-center border-bottom border-success border-opacity-25">
                                        <span className="text-success fw-semibold small text-uppercase">Fase 3</span>
                                        <Badge bg="success" pill>Raccolta</Badge>
                                    </div>
                                    <Card.Body className="p-4 text-center">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                            <Apple size={28} className="text-success" />
                                        </div>
                                        <h5 className="fw-bold mb-2">Periodo dei frutti</h5>
                                        <p className="text-muted small mb-3">Periodo di maturazione e raccolta dei frutti.</p>
                                        <Badge bg="light" text="dark" className="border px-3 py-2 fs-6 fw-normal">
                                            {plant?.fruitPeriod?.lowerEndpoint && plant?.fruitPeriod?.upperEndpoint
                                                ? `Da ${new Date(plant.fruitPeriod.lowerEndpoint).toLocaleDateString("it-IT")} a ${new Date(plant.fruitPeriod.upperEndpoint).toLocaleDateString("it-IT")}`
                                                : "Non specificato"}
                                        </Badge>
                                    </Card.Body>
                                </Card>
                            </div>
                        </div>
                    </Container>
                </>
            )}
        </>
    );
}