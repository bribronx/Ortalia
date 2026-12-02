import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { updateProfile } from "../api/AuthApi";
import { Container, Card, Button, Row, Col, Form, Alert } from "react-bootstrap";
import { User, Mail, LogOut, Sprout, Pencil } from "lucide-react";

export default function Profile() {
    const { user, setUser, handleLogout } = useAuth();
    const navigate = useNavigate();

    const [editing, setEditing] = useState(false);
    const [username, setUsername] = useState(user?.username || "");
    const [email, setEmail] = useState(user?.email || "");
    const [password, setPassword] = useState("");
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    function startEditing() {
        setUsername(user?.username || "");
        setEmail(user?.email || "");
        setPassword("");
        setMessage(null);
        setEditing(true);
    }

    async function handleSave(e) {
        e.preventDefault();
        setSaving(true);
        setMessage(null);

        try {
            const updated = await updateProfile(username, email, password);
            setUser(updated);
            setEditing(false);
            setPassword("");
            setMessage({ type: "success", text: "Profilo aggiornato con successo!" });
        } catch (err) {
            setMessage({ type: "danger", text: err.message || "Errore durante l'aggiornamento." });
        } finally {
            setSaving(false);
        }
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-sm border-0 rounded-4">
                        <Card.Body className="p-4 p-md-5">
                            <div className="text-center mb-4">
                                <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle p-3 mb-3">
                                    <User size={40} className="text-success" />
                                </div>
                                <h2 className="fw-bold text-success mb-1">
                                    {user?.username || "Utente"}
                                </h2>
                                <p className="text-muted mb-0">Il tuo profilo Ortalia</p>
                            </div>

                            {message && (
                                <Alert
                                    variant={message.type}
                                    dismissible
                                    onClose={() => setMessage(null)}
                                >
                                    {message.text}
                                </Alert>
                            )}

                            {editing ? (
                                <Form onSubmit={handleSave}>
                                    <Form.Group className="mb-3">
                                        <Form.Label className="small fw-semibold text-muted">
                                            Nome utente
                                        </Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label className="small fw-semibold text-muted">
                                            Email
                                        </Form.Label>
                                        <Form.Control
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label className="small fw-semibold text-muted">
                                            Nuova password (opzionale)
                                        </Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Lascia vuoto per non cambiarla"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </Form.Group>

                                    <div className="d-flex gap-2">
                                        <Button
                                            type="submit"
                                            variant="success"
                                            className="flex-grow-1"
                                            disabled={saving}
                                        >
                                            {saving ? "Salvataggio..." : "Salva"}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline-secondary"
                                            disabled={saving}
                                            onClick={() => setEditing(false)}
                                        >
                                            Annulla
                                        </Button>
                                    </div>
                                </Form>
                            ) : (
                                <>
                                    <div className="d-flex flex-column gap-3 mb-4">
                                        <div className="p-3 bg-light rounded-3 d-flex align-items-center gap-3">
                                            <User size={20} className="text-success flex-shrink-0" />
                                            <div>
                                                <div className="small text-muted">Nome utente</div>
                                                <div className="fw-semibold">
                                                    {user?.username || "Non disponibile"}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-3 bg-light rounded-3 d-flex align-items-center gap-3">
                                            <Mail size={20} className="text-success flex-shrink-0" />
                                            <div>
                                                <div className="small text-muted">Email</div>
                                                <div className="fw-semibold">
                                                    {user?.email || "Non disponibile"}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="d-flex flex-column flex-sm-row gap-2">
                                        <Button
                                            variant="outline-success"
                                            className="d-flex align-items-center justify-content-center gap-2"
                                            onClick={startEditing}
                                        >
                                            <Pencil size={18} />
                                            Modifica dati
                                        </Button>

                                        <Button
                                            variant="success"
                                            className="flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                                            onClick={() => navigate("/my-plants")}
                                        >
                                            <Sprout size={18} />
                                            Le mie piante
                                        </Button>

                                        <Button
                                            variant="outline-danger"
                                            className="d-flex align-items-center justify-content-center gap-2"
                                            onClick={handleLogout}
                                        >
                                            <LogOut size={18} />
                                            Esci
                                        </Button>
                                    </div>
                                </>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
