import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { getUserPlants, waterPlant } from "../api/UserPlantApi.js";
import UserPlantCard from "../components/UserPlantCard.jsx";
import { Container, Row, Col, Alert, Spinner, Button } from "react-bootstrap";
import { Sprout } from "lucide-react";

export default function UserPlants() {
    const [userPlants, setUserPlants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [actionError, setActionError] = useState(null);
    const [actionLoadingId, setActionLoadingId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        let isMounted = true;

        async function fetchPlants() {
            try {
                const response = await getUserPlants();
                if (isMounted) {
                    setUserPlants(Array.isArray(response) ? response : []);
                }
            } catch (err) {
                if (isMounted) {
                    console.error("Errore durante il recupero delle piante:", err);
                    setError(err.message || "Errore durante il recupero delle tue piante.");
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchPlants();
        return () => { isMounted = false; };
    }, []);


    const sortedPlants = useMemo(
        () => [...userPlants].sort((a, b) => Number(b.needsWatering) - Number(a.needsWatering)),
        [userPlants]
    );

    async function handleWater(e, plantId) {
        e.stopPropagation();
        setActionLoadingId(plantId);
        setActionError(null);
        try {
            const updated = await waterPlant(plantId);
            setUserPlants((prev) =>
                prev.map((item) => (item.plant?.id === plantId ? updated : item))
            );
        } catch (err) {
            console.error("Errore durante l'annaffiatura:", err);
            setActionError("Non è stato possibile registrare l'annaffiatura: " + err.message);
        } finally {
            setActionLoadingId(null);
        }
    }

    return (
        <Container className="py-4">
            <Row className="mb-4">
                <Col>
                    <h2 className="fw-bold text-success-emphasis d-flex align-items-center gap-2">
                        <Sprout className="text-success" size={32} />
                        Le mie piante
                    </h2>
                    <p className="text-muted">Gestisci e monitora le piante che stai coltivando nel tuo orto.</p>
                </Col>
            </Row>

            {actionError && (
                <Alert variant="warning" dismissible onClose={() => setActionError(null)}>
                    {actionError}
                </Alert>
            )}

            {loading ? (
                <div className="text-center py-5">
                    <Spinner animation="border" variant="success" />
                    <p className="text-muted mt-2">Caricamento delle tue piante in corso...</p>
                </div>
            ) : error ? (
                <Alert variant="danger">{error}</Alert>
            ) : sortedPlants.length > 0 ? (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {sortedPlants.map((item) => (
                        <Col key={item.id}>
                            <UserPlantCard
                                item={item}
                                watering={actionLoadingId === item.plant?.id}
                                onWater={handleWater}
                                onOpen={(plantId) => navigate(`/my-plants/${plantId}`)}
                            />
                        </Col>
                    ))}
                </Row>
            ) : (
                <div className="text-center py-5 border rounded-4 bg-light">
                    <Sprout size={48} className="text-muted mb-3" />
                    <h5 className="fw-semibold">Nessuna pianta coltivata al momento</h5>
                    <p className="text-muted mb-3">
                        Esplora il catalogo piante per aggiungerne una al tuo orto.
                    </p>
                    <Button variant="success" onClick={() => navigate("/piante")}>
                        Scopri piante
                    </Button>
                </div>
            )}
        </Container>
    );
}