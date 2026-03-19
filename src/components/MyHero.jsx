import React from 'react';
import { Carousel, Card, Button, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';


function MyHero({ onButtonClick }) {
    return (
        <Container className='mt-5'>
            <Carousel fade variant='dark' indicators={false}>

                <Carousel.Item>
                    <Row className='justify-content-center'>
                        <Col md={6}>
                            <Card className='text-center shadow-sm border-0'>
                                <Card.Body className='p-5'>
                                    <div className="mb-3">
                                        <i className="bi bi-person-vcard text-primary" style={{ fontSize: '3rem' }}></i>
                                    </div>
                                    <Card.Title className='fw-bold'>Sobre Mi </Card.Title>
                                    <Card.Text>Conoce más sobre mi formación y visión profesional.</Card.Text>
                                    <Button variant="primary" href="#detalles" onClick={() => onButtonClick("0")}>Leer Descripción</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Carousel.Item>


                <Carousel.Item>
                    <Row className="justify-content-center">
                        <Col md={6}>
                            <Card className="text-center shadow-sm border-0">
                                <Card.Body className="p-5">
                                    <div className="mb-3">
                                        <i className="bi bi-briefcase-fill text-success" style={{ fontSize: '3rem' }}></i>
                                    </div>
                                    <Card.Title className="fw-bold">Perfil Laboral</Card.Title>
                                    <Card.Text>Detalles de mi trayectoria en soporte y gestión IT.</Card.Text>
                                    {/* onClick envía "1" para abrir el segundo ítem del acordeón */}
                                    <Button variant="success" href="#detalles" onClick={() => onButtonClick("1")}>
                                        Ver trayectoria
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Carousel.Item>

                <Carousel.Item>
                    <Row className="justify-content-center">
                        <Col md={6}>
                            <Card className="text-center shadow-sm border-0">
                                <Card.Body className="p-5">
                                    <div className="mb-3">
                                        <i className="bi bi-gear-fill text-info" style={{ fontSize: '3rem' }}></i>
                                    </div>
                                    <Card.Title className="fw-bold">Conocimientos Técnicos</Card.Title>
                                    <Card.Text>Mi stack tecnológico: Java, Spring, React y más.</Card.Text>
                                    {/* onClick envía "2" para abrir el tercer ítem del acordeón */}
                                    <Button variant="info" className="text-white" href="#detalles" onClick={() => onButtonClick("2")}>
                                        Explorar Skills
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Carousel.Item>

            </Carousel>
        </Container>







    );
}
export default MyHero;