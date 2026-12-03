import { useState, useEffect } from "react";
import { Card, Spinner, Alert, Stack, Button, Modal, Form, ListGroup } from "react-bootstrap";
import { Sun, CloudRain, CloudSnow, MapPin, Search } from "lucide-react";
import { getForecast, getForecastByCity, searchCities } from "../api/MeteoApi.js";

function pickIcon({ rain, prob, max }) {
    if (rain > 0 && max <= 2) return CloudSnow;
    if (rain > 0 && prob >= 30) return CloudRain;
    return Sun;
}


function ChangeHint({ text }) {
    return (
        <div className="mt-3 small text-success border border-success rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1">
            <MapPin size={14} />
            {text}
        </div>
    );
}

export default function MeteoWidget() {
    const [selectedCity, setSelectedCity] = useState(null);
    const [geoAttempt, setGeoAttempt] = useState(0);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [cityInput, setCityInput] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        setError(null);

        const load = async (fetcher, label) => {
            try {
                const data = await fetcher();
                if (cancelled) return;
                const d = data?.daily;
                if (!d) throw new Error("Dati meteo non disponibili");
                setWeather({
                    label,
                    max: Math.round(d.temperature_2m_max[0]),
                    min: Math.round(d.temperature_2m_min[0]),
                    rain: d.precipitation_sum[0],
                    prob: d.precipitation_probability_max[0],
                });
            } catch (e) {
                if (!cancelled) setError(e.message || "Impossibile recuperare il meteo");
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        if (selectedCity?.lat != null && selectedCity?.lon != null) {
            load(() => getForecast(selectedCity.lat, selectedCity.lon), selectedCity.name);
        } else if (selectedCity) {
            load(() => getForecastByCity(selectedCity.name), selectedCity.name);
        } else if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                ({ coords }) => load(() => getForecast(coords.latitude, coords.longitude), "La tua posizione"),
                () => {
                    if (cancelled) return;
                    setLoading(false);
                    setError("Posizione non disponibile");
                },
                { timeout: 10000 }
            );
        } else {
            setLoading(false);
            setError("Geolocalizzazione non supportata");
        }

        return () => {
            cancelled = true;
        };
    }, [selectedCity, geoAttempt]);


    useEffect(() => {
        const trimmed = cityInput.trim();
        if (!showModal || trimmed.length < 1) {
            setSuggestions([]);
            setSearching(false);
            return;
        }
        let cancelled = false;
        setSearching(true);
        const timer = setTimeout(async () => {
            try {
                const res = await searchCities(trimmed);
                if (!cancelled) setSuggestions(Array.isArray(res) ? res : []);
            } catch {
                if (!cancelled) setSuggestions([]);
            } finally {
                if (!cancelled) setSearching(false);
            }
        }, 250);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [cityInput, showModal]);

    const handleUseGeolocation = () => {
        setSelectedCity(null);
        setGeoAttempt((n) => n + 1);
        setShowModal(false);
    };

    const selectCity = (city) => {
        setSelectedCity(city);
        setCityInput("");
        setSuggestions([]);
        setShowModal(false);
    };

    const handleCitySubmit = (e) => {
        e.preventDefault();
        const trimmed = cityInput.trim();
        if (trimmed) selectCity({ name: trimmed });
    };


    const Icon = weather ? pickIcon(weather) : null;

    return (
        <>
            <Card className="p-3 border-0 flex-fill">
                <Card.Body
                    onClick={() => setShowModal(true)}
                    role="button"
                    tabIndex={0}
                    aria-label="Cambia località"
                    className="d-flex flex-column text-center justify-content-center align-items-center bg-success-subtle rounded-5 p-3"
                    style={{ cursor: "pointer", maxWidth: "100%", width: "100%" }}
                >
                    {loading && <Spinner animation="border" />}

                    {error && !loading && (
                        <>
                            <Alert variant="warning" className="w-100 mb-0">{error}</Alert>
                            <ChangeHint text="Scegli una località" />
                        </>
                    )}

                    {weather && !loading && !error && (
                        <>
                            <div className="d-flex flex-column align-items-center gap-2">
                                <Icon size={48} />
                                <Stack gap={1} className="w-auto">
                                    <div className="display-5 lh-1">{weather.max}°</div>
                                    <div className="display-5 lh-1 text-muted">{weather.min}°</div>
                                </Stack>
                            </div>
                            <div className="fw-semibold mt-2">{weather.label}</div>
                            <div className="text-muted small">Pioggia {Math.round(weather.prob)}%</div>
                            <ChangeHint text="Cambia località" />
                        </>
                    )}
                </Card.Body>
            </Card>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered className="d-md-block">
                <Modal.Header closeButton>
                    <Modal.Title className="fs-6 fw-semibold d-md-block">{weather ? "Cambia località" : "Scegli località"}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="d-flex flex-column gap-3 p-2 p-md-3">
                    <Button
                        variant="outline-success"
                        className="d-flex align-items-center justify-content-center gap-2"
                        onClick={handleUseGeolocation}
                    >
                        <MapPin size={18} />
                        Usa geolocalizzazione
                    </Button>

                    <Form onSubmit={handleCitySubmit} className="d-flex gap-2">
                        <Form.Control
                            type="text"
                            placeholder="Inserisci città..."
                            value={cityInput}
                            onChange={(e) => setCityInput(e.target.value)}
                            autoFocus
                        />
                        <Button type="submit" variant="success" disabled={!cityInput.trim()}>
                            <Search size={18} />
                        </Button>
                    </Form>

                    {searching ? (
                        <Spinner animation="border" className="align-self-center" />
                    ) : suggestions.length > 0 && (
                        <ListGroup>
                            {suggestions.map((item) => (
                                <ListGroup.Item
                                    key={item.id}
                                    action
                                    onClick={() =>
                                        selectCity({
                                            name: item.name,
                                            lat: item.latitude,
                                            lon: item.longitude,
                                        })
                                    }
                                    className="py-2 px-2 py-sm-3 px-sm-3 small"
                                >
                                    <span className="fw-semibold">{item.name}</span>
                                    {(item.admin1 || item.country) && (
                                        <span className="text-muted">
                                            {" — "}
                                            {[item.admin1, item.country].filter(Boolean).join(", ")}
                                        </span>
                                    )}
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    )}
                </Modal.Body>
            </Modal>
        </>
    );
}