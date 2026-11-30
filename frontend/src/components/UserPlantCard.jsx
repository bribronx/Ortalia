import { Card, Badge, Button, Spinner } from "react-bootstrap";
import { Droplets, Calendar, AlertCircle } from "lucide-react";

const PLACEHOLDER_IMG = "/placeholder-plant.png";


export default function UserPlantCard({ item, watering, onWater, onOpen }) {
    const plant = item.plant || {};



    return (
        <Card
            className="shadow-sm h-100 border-0 rounded-3 overflow-hidden d-flex flex-column"
            onClick={() => onOpen(plant.id)}
            role="button"
            tabIndex={0}
            style={{ cursor: "pointer" }}
        >
            <div className="position-relative">
                <Card.Img
                    src={plant.imageUrl || PLACEHOLDER_IMG}
                    alt={plant.name || "Pianta"}
                    onError={(e) => { e.currentTarget.src = PLACEHOLDER_IMG; }}
                    style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="position-absolute top-0 end-0 m-2">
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
            </div>

            <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                    <Card.Title className="fw-bold text-success mb-1">
                        {plant.name || "Pianta"}
                    </Card.Title>
                    <Card.Subtitle className="mb-3 text-muted fst-italic small">
                        {plant.scientificName}
                    </Card.Subtitle>

                    <div className="small text-secondary mb-2 d-flex align-items-center gap-2">
                        <Droplets size={16} className="text-primary" />
                        <span>
                            Ogni <strong>{item.effectiveWateringIntervalDays}</strong> giorni
                        </span>
                    </div>

                    <div className="small text-secondary mb-3 d-flex align-items-center gap-2">
                        <Calendar size={16} className="text-success" />
                        <span>
                            Prossima irrigazione:{" "}
                            <strong>{new Date(item.nextWateringDate).toLocaleDateString("it-IT")}</strong>
                        </span>
                    </div>
                </div>

                <Button
                    variant={item.needsWatering ? "primary" : "outline-primary"}
                    size="sm"
                    className="w-100 d-flex align-items-center justify-content-center gap-2 mt-2"
                    disabled={watering}
                    onClick={(e) => onWater(e, plant.id)}
                >
                    {watering ? (
                        <Spinner size="sm" animation="border" />
                    ) : (
                        <>
                            <Droplets size={16} />
                            Annaffia ora
                        </>
                    )}
                </Button>
            </Card.Body>
        </Card>
    );
}
