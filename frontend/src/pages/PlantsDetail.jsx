import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { getPlantById } from "../api/PlantApi.js";
import { Card, Container, Image, Button, Spinner, Row, Col, Alert, Badge } from "react-bootstrap";
import { ArrowLeft, Leaf, Droplets, LineDotTopVertical, Thermometer, Sunset, Ruler, Box } from "lucide-react";

export default function PlantsDetail() {
    const { id } = useParams();
    const [plant, setPlant] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchPlant() {
            setLoading(true);
            try {
                const response = await getPlantById(id);
                if (response) {
                    console.log('Plant data received:', response);
                    setPlant(response);
                }
            }
            catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchPlant();
    }, [id]);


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
                        <Card className="shadow-lg border-0 rounded-3 mb-4 overflow-hidden">
                            <Row className="g-0">
                                <Col md={5}>
                                    <Image
                                        src={plant?.imageUrl || "https://via.placeholder.com/400x300?text=No+Image"}
                                        fluid
                                        rounded
                                        className="h-100"
                                        style={{ height: '400px', objectFit: 'cover' }}
                                    />
                                </Col>
                                <Col md={7}>
                                    <div className="p-4">
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <div>
                                                <h2 className="fw-bold text-success display-6">{plant?.name}</h2>
                                                <h5 className="text-muted fst-italic mb-1">{plant?.scientificName}</h5>
                                                {plant?.family && (
                                                    <p className="text-muted mb-2">
                                                        <span className="me-2">Famiglia: {plant?.family}</span> 
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <p className="text-secondary mb-2 small text-uppercase fw-bold letter-spacing-1">Descrizione</p>
                                            <p className="lead">{plant?.description || "Nessuna descrizione disponibile."}</p>
                                        </div>

                                        <Row className="mb-3">
                                            <Col md={6}>
                                                <Badge bg="info" variant="outline" className="py-2 px-3 mb-2">
                                                    {plant?.family || "Non classificata"}
                                                </Badge>
                                            </Col>
                                            <Col md={6}>
                                                <span className="text-muted small">
                                                    <LineDotTopVertical className="text-success"/> <strong>Habitat:</strong> {plant?.habitat || "Non disponibile"}
                                                </span>
                                            </Col>
                                        </Row>
                                    </div>
                                </Col>
                            </Row>
                        </Card>


                        <Container className="mb-4">
                            <h3 className="fw-bold text-success mb-4 display-6">
                                <Leaf size={28} className="me-2" />
                                Proprietà della Pianta
                            </h3>

                            <Row xs={1} md={2} lg={3} xl={2} className="g-4">
                                <Col>
                                    <Card className="d-flex border-0 shadow-sm hover-shadow transition">
                                        <Card.Body className="p-4 text-center">
                                            <Droplets size={32} className="text-success mb-3" />
                                            <h5 className="fw-bold mb-2">Irrigazione</h5>
                                            <p className="small mb-0">{`Ogni ${plant?.defaultWateringIntervalDays || 7} giorni`}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col>
                                    <Card className="d-flex border-0 shadow-sm hover-shadow transition">
                                        <Card.Body className="p-4 text-center">
                                            <Thermometer size={32} className="text-success mb-3" />
                                            <h5 className="fw-bold mb-2">Temperatura</h5>
                                            <p className="small mb-0">{`Tra ${plant?.temperatureRequirements?.lowerEndpoint || 15} e ${plant?.temperatureRequirements?.upperEndpoint || 30} °C`}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col>
                                    <Card className="d-flex border-0 shadow-sm hover-shadow transition">
                                        <Card.Body className="p-4 text-center">
                                            <Box size={32} className="text-success mb-3" />
                                            <h5 className="fw-bold mb-2">Terreno</h5>
                                            <p className="small mb-0">{plant?.soilType || "Non specificato"}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col>
                                    <Card className="d-flex border-0 shadow-sm hover-shadow transition">
                                        <Card.Body className="p-4 text-center">
                                            <Sunset size={32} className="text-success mb-3" />
                                            <h5 className="fw-bold mb-2">Luce</h5>
                                            <p className="small mb-0">{plant?.sunlightRequirements || "Non specificato"}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col>
                                    <Card className="d-flex border-0 shadow-sm hover-shadow transition">
                                        <Card.Body className="p-4 text-center">
                                            <Leaf size={32} className="text-success mb-3" />
                                            <h5 className="fw-bold mb-2">Controlli</h5>
                                            <p className="small mb-0">{plant?.pestControlMethods || "Non specificato"}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                                <Col>
                                    <Card className="d-flex border-0 shadow-sm hover-shadow transition">
                                        <Card.Body className="p-4 text-center">
                                            <Ruler size={32} className="text-success mb-3" />
                                            <h5 className="fw-bold mb-2">Altezza</h5>
                                            <p className="small mb-0">{plant?.height?.lowerEndpoint ? `${plant?.height.lowerEndpoint} - ${plant?.height.upperEndpoint} cm` : "Non disponibile"}</p>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>
                        </Container>
                    </>
                )}
            </Container>
        </>
    );
}