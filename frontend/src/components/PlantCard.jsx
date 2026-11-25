import { Card, Col, Container, Modal, NavLink, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router';

export default function PlantCard({ plant}) {
const navigate = useNavigate();

  return (
    <>
      <Card className="shadow-sm h-100 border-0 rounded-3" onClick={() => navigate(`/plants/${plant.id}`)} style={{ cursor: 'pointer' }}>
        <Card.Img
          src={plant.imageUrl || "https://via.placeholder.com/300x200?text=No+Image"}
          style={{
            height: '200px',
            objectFit: 'cover'
          }} />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="fw-bold text-success">{plant.name}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted fst-italic">
            {plant.scientificName}
          </Card.Subtitle>
        </Card.Body>
      </Card>
    </>
  )
}