import Card from 'react-bootstrap/Card';
import Container from "react-bootstrap/Container";

export default function AppCard({ image, title, description, border }) {
  return (
    <Container className="align-items-center p-5 text-center" sm={6}>
      <Card className="text-center" border={border}>
        <Card.Img src={image} />
        <Card.Body>
          <Card.Title className="align-items-center">{title}</Card.Title>
          <Card.Text>{description}</Card.Text>
        </Card.Body>
      </Card>
    </Container>
  )
}