import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getUserPlantById, waterPlant, updateWatering } from "../api/UserPlantApi";
import { Card, Container, Button, Row, Col, Image, Spinner, Alert, Badge, Form } from "react-bootstrap";
import { ArrowLeft, LineDotTopVertical, Droplets, AlertCircle } from "lucide-react";

function formatDate(dateStr) {
    return dateStr ? new Date(dateStr).toLocaleDateString("it-IT") : "Non disponibile";
}

export default function UserPlantsDetail() {

    const { plantId } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [watering, setWatering] = useState(false);
    const [customDays, setCustomDays] = useState("");
    const [savingInterval, setSavingInterval] = useState(false);
    const [actionMessage, setActionMessage] = useState(null);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError(null);

        async function fetchPlant() {
            try {
                const response = await getUserPlantById(plantId);
                if (isMounted) {
                    setItem(response);
                    setCustomDays(response.customWateringIntervalDays ?? "");
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || "Errore durante il recupero della pianta.");
                    console.error(err);
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchPlant();
        return () => { isMounted = false; };
    }, [plantId]);

    async function handleWaterNow() {
        setWatering(true);
        setActionMessage(null);
        try {
            const updated = await waterPlant(plantId);
            setItem(updated);
            setActionMessage({ type: "success", text: "Annaffiatura registrata!" });
        } catch (err) {
            setActionMessage({ type: "danger", text: err.message || "Errore durante l'annaffiatura." });
        } finally {
            setWatering(false);
        }
    }

    async function handleSaveInterval(e) {
        e.preventDefault();
        setSavingInterval(true);
        setActionMessage(null);

        const days = customDays === "" ? null : Number(customDays);
        if (days !== null && (Number.isNaN(days) || days < 1)) {
            setActionMessage({ type: "danger", text: "Inserisci un numero di giorni maggiore di 0." });
            setSavingInterval(false);
            return;
        }

        try {
            const updated = await updateWatering(plantId, null, days);
            setItem(updated);
            setCustomDays(updated.customWateringIntervalDays ?? "");
            setActionMessage({ type: "success", text: "Intervallo di annaffiatura aggiornato!" });
        } catch (err) {
            setActionMessage({ type: "danger", text: err.message || "Errore durante il salvataggio." });
        } finally {
            setSavingInterval(false);
        }
    }

    const plant = item?.plant || null;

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
                <div className="text-center py-5">
                    <Spinner animation="border" variant="success" />
                    <p className="text-muted mt-2">Caricamento pianta...</p>
                </div>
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
                                            <Button variant="outline-secondary" size="lg" className="d-flex align-items-center justify-content-center gap-2" 
                                            onClick={() => navigate(`/plants/${plantId}`)}>
                                                Dettagli pianta
                                            </Button>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card>
                        <Card className="shadow-sm border-0 rounded-3 mb-4">
                            <Card.Body className="p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h4 className="fw-bold text-success mb-0 d-flex align-items-center gap-2">
                                        <Droplets size={22} />
                                        Annaffiatura
                                    </h4>
                                    {item.needsWatering ? (
                                        <Badge bg="danger" className="d-flex align-items-center gap-1 shadow-sm px-2 py-1">
                                            <AlertCircle size={14} /> Da bagnare
                                        </Badge>
                                    ) : (
                                        <Badge bg="success" className="d-flex align-items-center gap-1 shadow-sm px-2 py-1">
                                            <Droplets size={14} /> Bagnata
                                        </Badge>
                                    )}
                                </div>

                                {actionMessage && (
                                    <Alert
                                        variant={actionMessage.type}
                                        dismissible
                                        onClose={() => setActionMessage(null)}
                                    >
                                        {actionMessage.text}
                                    </Alert>
                                )}

                                <Row className="g-3 mb-4">
                                    <Col md={4}>
                                        <div className="p-3 bg-light rounded-3 h-100">
                                            <div className="small text-muted">Ultima annaffiatura</div>
                                            <div className="fw-semibold">
                                                {item.lastWateredAt ? formatDate(item.lastWateredAt) : "Mai"}
                                            </div>
                                        </div>
                                    </Col>
                                    <Col md={4}>
                                        <div className="p-3 bg-light rounded-3 h-100">
                                            <div className="small text-muted">Prossima annaffiatura</div>
                                            <div className="fw-semibold">{formatDate(item.nextWateringDate)}</div>
                                        </div>
                                    </Col>
                                    <Col md={4}>
                                        <div className="p-3 bg-light rounded-3 h-100">
                                            <div className="small text-muted">Intervallo attuale</div>
                                            <div className="fw-semibold">
                                                Ogni {item.effectiveWateringIntervalDays} giorni
                                                {item.customWateringIntervalDays ? " (personalizzato)" : " (predefinito)"}
                                            </div>
                                        </div>
                                    </Col>
                                </Row>

                                <Row className="g-3 align-items-end">
                                    <Col md={6}>
                                        <Form onSubmit={handleSaveInterval}>
                                            <Form.Label className="small fw-semibold text-muted">
                                                Intervallo personalizzato (giorni)
                                            </Form.Label>
                                            <div className="d-flex gap-2">
                                                <Form.Control
                                                    type="number"
                                                    min={1}
                                                    placeholder="Lascia vuoto per predefinito"
                                                    value={customDays}
                                                    onChange={(e) => setCustomDays(e.target.value)}
                                                />
                                                <Button type="submit" variant="outline-success" disabled={savingInterval}>
                                                    {savingInterval ? "Salvataggio..." : "Salva"}
                                                </Button>
                                            </div>
                                        </Form>
                                    </Col>
                                    <Col md={6} className="text-md-end">
                                        <Button
                                            variant={item.needsWatering ? "primary" : "outline-primary"}
                                            className="w-100 w-md-auto"
                                            disabled={watering}
                                            onClick={handleWaterNow}
                                        >
                                            {watering ? "Registrazione..." : "Annaffia ora"}
                                        </Button>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Container>
                </>
            )}
        </>
    );
}