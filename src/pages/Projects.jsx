import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

const Projects = () => {
    const misProyectos = [
        {
            title: 'Evaluación Backend Spring',
            description: 'API REST robusta desarrollada con Java y Spring . Implementa Spring MVC, Java, Thymeleaf, Bootstrap 5, Aspectos (AOP).',
            tech: ['Java', 'Spring', 'MYSQL', 'MVC'],
            link: 'https://github.com/Leomc25/Evaluacion2-Spring-JavaBackEnd', // 
            icon: 'bi-database-fill-gear'
        },
        {
            title: 'Evaluación Final Front-End (Angular)',
            description: 'Se implementó un sistema web para una posta médica u hospital. Diseñada como una Single Page Application (SPA) responsiva y dinámica.',
            tech: ['Angular', 'React Router', 'Bootstrap 5', 'UX/UI'],
            link: 'https://github.com/Leomc25/FrontEndAngular', // 
            icon: 'bi-window-sidebar'
        },
        {
            title: 'Evaluación Final Back-End (Java & React)',
            description: 'Se implementó el sistema web de Tareas con el uso de MicroServicios, SpringBoot & React como Front y también consumo de APIS + Conexión hacia una BD como MYSQL',
            tech: ['React', 'React Router', 'MicroServicios', 'UX/UI', 'MYSQL', 'SpringBoot'],
            link: 'https://github.com/Leomc25/Proyecto-Final-con-MicroServicios-React', // 
            icon: 'bi-window-sidebar'
        }

    ];

    return (
        <Container className="mt-5 pt-5 pb-5">
            <h2 className="text-center fw-bold mb-2 text-primary">Proyectos Técnicos</h2>
            <p className="text-center text-muted mb-5">Evidencia de desarrollo y arquitectura de software.</p>
            
            <Row className="g-4">
                {misProyectos.map((proyecto, index) => (
                    <Col xs={12} md={6} key={index}>
                        <Card className="h-100 shadow-sm border-0 border-top border-4 border-primary">
                            <Card.Body className="d-flex flex-column">
                                <div className="d-flex align-items-center mb-3">
                                    <i className={`bi ${proyecto.icon} text-primary fs-3 me-3`}></i>
                                    <Card.Title className="fw-bold mb-0">{proyecto.title}</Card.Title>
                                </div>
                                <Card.Text className="text-secondary flex-grow-1">
                                    {proyecto.description}
                                </Card.Text>
                                <div className="mb-4">
                                    {proyecto.tech.map((t, i) => (
                                        <Badge key={i} bg="dark" className="me-1 fw-normal">{t}</Badge>
                                    ))}
                                </div>
                                <Button 
                                    variant="outline-dark" 
                                    className="rounded-pill" 
                                    href={proyecto.link} 
                                    target="_blank"
                                >
                                    <i className="bi bi-github me-2"></i>Ver en GitHub
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Projects;