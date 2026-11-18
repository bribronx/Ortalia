import { useState, useEffect } from "react";
import {Card, Spinner, Alert, Col, Row, Container, Stack} from "react-bootstrap";
import { Sun, CloudRain, CloudSnow, Cloud } from "lucide-react";
import { getForecast, getForecastByCity } from "../api/MeteoApi.js";

function pickIcon({ rain, prob, max }) {
    if (rain > 0 && max <= 2) return CloudSnow;
    if (rain > 0 && prob >= 30) return CloudRain;
    return Sun;
}

export default function MeteoWidget({ city }) {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        const load = async (fetcher, label) => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetcher();
                if (cancelled) return;
                const d = data.daily;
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

        if (city) {
            load(() => getForecastByCity(city), city);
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
    }, [city]);

    const Icon = weather ? pickIcon(weather) : null;

    return (
        <Card className="p-3 border-0 flex-fill">
            <Card.Body
                className="d-flex flex-column text-center justify-content-center align-items-center bg-light rounded-5 p-4"
                style={{ maxWidth: "300px" }}
            >
                {loading && <Spinner animation="border" />}
                {error && !loading && <Alert variant="warning" className="w-100 mb-0">{error}</Alert>}
                {weather && !loading && !error && (
                    <>
                        <div className="d-flex justify-content-center align-items-center gap-3">
                            <Icon size={64} />
                            <Stack gap={0} className="w-auto">
                                <div className="display-5 lh-1">{weather.max}°</div>
                                <div className="display-5 lh-1 text-muted">{weather.min}°</div>
                            </Stack>
                        </div>
                        <div className="fw-semibold mt-3">{weather.label}</div>
                        <div className="text-muted small">Pioggia {Math.round(weather.prob)}%</div>
                    </>
                )}
            </Card.Body>
        </Card>
    );
}
