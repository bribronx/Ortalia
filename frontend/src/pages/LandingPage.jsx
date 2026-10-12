import AppNavbar from "../components/Navbar.jsx";
import '../App.css'
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import gardenImage from "../assets/garden.jpg";
import { Link } from "react-router";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { motion } from 'motion/react';
import Card from "react-bootstrap/Card";
import {
  Sprout,
  Droplets,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import {Image} from "react-bootstrap";



function LandingPage() {

  const fadeInUp = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
      },
    },
  };

  return (
      <>
        <div className="background-gradient">
          <AppNavbar actions={
                       <>
                         <Button
                             as={Link}
                             to="/login"
                             variant="outline-success"
                             size="sm"
                         >
                           Accedi
                         </Button>

                         <Button
                             as={Link}
                             to="/registrati"
                             variant="outline-success"
                             size="sm"
                         >
                           Registrati
                         </Button>
                       </>
                     }>
          </AppNavbar>
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center justify-center pt-5 p-5 top-100" style={{ marginTop: "6rem" }}>

            <div className="container mx-auto px-6 text-center pt-5 pb-5 top-100">
              <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                <motion.h1
                    variants={fadeInUp}
                    className="text-success-emphasis fw-bold display-1 mb-4"
                >
                  Ortalia
                </motion.h1>
                <motion.h2
                    variants={fadeInUp}
                    className="text-success fw-bold display-5 mb-4"
                >
                  Il tuo orto intelligente
                </motion.h2>
                <motion.p
                    variants={fadeInUp}
                    className="text-secondary lead fs-6"
                >
                  Ortalia è il tuo orto intelligente, progettato per aiutarti a gestire il tuo giardino in modo semplice e efficace.
                </motion.p>
              </motion.div>
            </div>
          </section>
          <Container className="p-5" fluid>

            <section className="px-6 pt-10 pb-5 py-5" style={{ marginTop: "4rem" }}>
              <Row className="justify-content-md-start flex-row gy-5">
                <Col xs={12} md={{ span: 5, offset: 1 }} className="d-flex flex-column">
                  <motion.div
                      variants={{
                        hidden: { x: -100, opacity: 0 },
                        visible: { x: 0, opacity: 1 }
                      }}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ amount: 0.6 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                  >
                    <Image src={gardenImage} alt="Garden" className="rounded mb-3" fluid />
                  </motion.div>
                </Col>
              </Row>

              <Row className={"justify-content-md-end flex-row gy-5"}>
                <Col xs={12} md={7} className={"d-flex flex-column"}>
                  <motion.div
                      variants={{
                        hidden: { x: 100, opacity: 0 },
                        visible: { x: 0, opacity: 1 }
                      }}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ amount: 0.6 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                  >
                  <Card className={"h-auto w-auto p-3 border-0 bg-transparent"}>
                    <Card.Body className={"text-center d-flex flex-column"}>
                      <Card.Title className={"fw-bold text-success-emphasis fs-5 mb-2"}>
                        <div className="text-success fw-bold">
                          Gestisci il tuo orto in modo intelligente
                        </div>
                      </Card.Title>
                      <Card.Text className={"text-center p-3"}>
                        Con Ortalia, puoi monitorare le condizioni del tuo orto in tempo reale,
                        ricevere consigli personalizzati e gestire le tue piante in modo più
                        efficiente.
                      </Card.Text>
                    </Card.Body>
                  </Card>
                    </motion.div>
                </Col>
              </Row>
            </section>

            <section className="py-5">
              <Container className="py-4">
                <Row className="text-center justify-content-center mb-5">
                  <Col lg={7}>
              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-1 fw-semibold mb-2">
                Tutto ciò di cui hai bisogno
              </span>
                    <h2 className="fw-bold display-6 text-success-emphasis mb-3">
                      Funzionalità pensate per chi ama coltivare
                    </h2>
                    <p className="text-secondary lead fs-6">
                      Dalla semina al raccolto nel piatto: ogni fase del tuo giardino è monitorata con precisione e semplicità.
                    </p>
                  </Col>
                </Row>

                <Row className="gy-4">
                  <Col md={6} lg={3}>
                    <motion.div variants={fadeInUp} initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.8 }}>
                      <Card className="h-100 p-3 border-0">
                        <Card.Body className="d-flex flex-column">
                          <Droplets size={26} />
                          <Card.Title className="fw-bold text-success-emphasis fs-5 mb-2">
                            Irrigazione dinamica
                          </Card.Title>
                          <Card.Text className="text-secondary">
                            Intervalli di annaffiatura intelligenti calcolati in base alla specie e alle condizioni atmosferiche quotidiane.
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </Col>

                  <Col md={6} lg={3}>
                    <motion.div variants={fadeInUp} initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.8 }}>
                      <Card className="h-100 p-3 border-0">
                        <Card.Body className="d-flex flex-column">
                          <Sprout size={26} />
                          <Card.Title className="fw-bold text-success-emphasis fs-5 mb-2">
                            Catalogo botanico
                          </Card.Title>
                          <Card.Text className="text-secondary">
                            Schede dettagliate per 20+ piante con requisiti di suolo, temperatura e sole
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </Col>

                  <Col md={6} lg={3}>
                    <motion.div variants={fadeInUp} initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.8 }}>
                      <Card className="h-100 p-3 border-0">
                        <Card.Body className="d-flex flex-column">
                          <Calendar size={26} />
                          <Card.Title className="fw-bold text-success-emphasis fs-5 mb-2">
                            Calendario stagionale
                          </Card.Title>
                          <Card.Text className="text-secondary">
                            Non perdere il momento ideale per seminare e raccogliere i tuoi ortaggi preferiti.
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </Col>

                  <Col md={6} lg={3}>
                    <motion.div variants={fadeInUp} initial="hidden"
                                whileInView="visible"
                                viewport={{ amount: 0.8 }}>
                      <Card className="h-100 p-3 border-0">
                        <Card.Body className="d-flex flex-column">
                          <ShieldCheck size={26} />
                          <Card.Title className="fw-bold text-success-emphasis fs-5 mb-2">
                            Difesa delle piante
                          </Card.Title>
                          <Card.Text className="text-secondary">
                            Consigli per prevenire afidi, lumache e parassiti.
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </Col>
                </Row>
              </Container>
            </section>

          </Container>
        </div>
      </>
  )
}

export default LandingPage
