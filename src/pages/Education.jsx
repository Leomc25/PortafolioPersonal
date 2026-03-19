import React, { useState } from 'react';
import { Container, Row, Col, Card, Badge, ListGroup, Button, Modal } from 'react-bootstrap';
import CertiCiber from '../assests/Ciberseguridad.png';
import CertiInglesB1 from '../assests/Ingles B1.png';
import CertiNetworks from '../assests/Introduction To Networks.png';
import CertiSQL from '../assests/Microsoft Certificate SQL Server.png';
import CertiPowerBi from '../assests/Power Bi Basico.png';
import CertiScrum from '../assests/Scrum.png';
import CertiSwitchAndRouting from '../assests/Switch and Routing Essentials.png';
import CertiPython from '../assests/Python.png';
import Bachiller1 from '../assests/Bachiller1.png';


const Education = () => {
    // Estado para manejar la visualización del certificado en el Modal
    const [showModal, setShowModal] = useState(false);
    const [currentCert, setCurrentCert] = useState({ title: '', img: '' });

    // Función para abrir el modal con el certificado específico
    const handleShowCert = (title, img) => {
        setCurrentCert({ title, img });
        setShowModal(true);
    };

    // Datos de ejemplo (Reemplaza con tus datos reales)
    const educacion = [
        {
            titulo: 'Ingeniería de Sistemas Computacionales',
            institucion: 'Universidad Privada del Norte',
            fecha: '2019 - 2024',
            estado: 'Bachiller o Grado Superior',
            descripcion: 'Enfoque en gestión de proyectos TI y desarrollo de software.',
            imgUrl: Bachiller1

        }
    ];

    const certificaciones = [

        {
            title: 'Power Bi (Básico)',
            issuer: 'IDAT',
            date: 'Ene 2023 - Febrero 2023',
            imgUrl: CertiPowerBi
        },
        {
            title: 'Fundamentos de Ciberseguridad',
            issuer: 'Cisco NetACAD',
            date: 'Ene 2023 - Febrero 2023',
            imgUrl: CertiCiber
        },
        {
            title: 'Introduction to Networks, Switching and Routing Essentials',
            issuer: 'Cisco NetACAD',
            date: 'Jul 2023 - Jun 2024',
            imgUrlNet: CertiNetworks,
            imgUrlSwitch: CertiSwitchAndRouting,
            isDouble: true
        },
        {
            title: 'Fundamentos de Python 1',
            issuer: 'Cisco NetACAD',
            date: 'Mayo 2023',
            imgUrl: CertiPython
        },
        {
            title: 'Ingles B1',
            issuer: 'WeTalk UPN',
            date: 'Nov 2025',
            imgUrl: CertiInglesB1
        },
        {
            title: 'Scrum Fundamentals',
            issuer: 'CertiProf',
            date: 'Abril 2024',
            imgUrl: CertiScrum
        },
        {
            title: 'SQL Base de Datos Relacionales',
            issuer: 'CertiProf',
            date: 'Mayo 2025',
            imgUrl: CertiSQL
        },



    ];

    const logros = [
        {
            title: 'Mejora de Procesos - Fractalia',
            description: 'Diseñé diagramas de flujo y de actividades en la campaña CTC Chile para ayudar y resolver problemas frecuentes de forma más rápida en la Mesa TI',
            tech: ['Bizaggi', 'Visio']
        },
        {
            title: 'Eficiencia Operativa - GSS',
            description: 'Aumento del Indicador FCR en un 5% en la campaña de Vodafone Loyalty (GSS) mediante seguimientos a usuarios críticos y capacitaciones al personal Front',
            tech: ['Excel', 'CSV', 'Amdocs Smart']
        },
        {
        title: 'Gestión de Activos TI - Casa Andina',
        description: 'Lideré el proceso de auditoría y envío de hardware desde la sede Arequipa, asegurando el cumplimiento de las políticas de infraestructura de la empresa.',
        icon: 'bi-truck', // Icono de logística
        tech: ['Gestión de Inventarios', 'Hardware', 'IT Asset Management']
    },
    {
        title: 'Documentación Técnica - Ubuntu Jv',
        description: 'Implementé una serie de videotutoriales para la administración de Microsoft 365, facilitando la creación de usuarios y buzones compartidos.',
        icon: 'bi-camera-video', // Icono de video
        tech: ['Microsoft Admin Center', 'Azure AD', 'Capacitación']
    }
    ];

    return (
        <Container className="mt-5 pt-5 pb-5">
            <h2 className="text-center fw-bold mb-5 text-primary">Formación Académica & Reconocimientos</h2>

            <Row className="g-4">
                {/* COLUMNA IZQUIERDA: EDUCACIÓN & CERTIFICACIONES */}
                <Col xs={12} lg={7}>
                    {/* Sección Educación */}
                    <div className="mb-5">
                        <h4 className="mb-4 border-bottom pb-2 text-secondary">
                            <i className="bi bi-mortarboard-fill me-2"></i>Educación Principal
                        </h4>
                        {educacion.map((edu, index) => (
                            <Card key={index} className="shadow-sm border-0 border-start border-4 border-primary mb-3 h-100">
                                <Card.Body>
                                    <div className="d-flex justify-content-between align-items-start gap-2">
                                        <div>
                                            <Card.Title className="fw-bold mb-1 text-dark">{edu.titulo}</Card.Title>
                                            <Card.Subtitle className="mb-2 text-muted">{edu.institucion} | {edu.fecha}</Card.Subtitle>
                                        </div>
                                        <Badge bg="primary" pill className="flex-shrink-0">{edu.estado}</Badge>
                                    </div>
                                    <Card.Text className="text-secondary small mt-2">{edu.descripcion}</Card.Text>
                                </Card.Body>
                            </Card>
                        ))}
                    </div>

                    {/* Sección Certificaciones */}
                    <div>
                        <h4 className="mb-4 border-bottom pb-2 text-secondary">
                            <i className="bi bi-patch-check-fill me-2"></i>Certificaciones Técnicas
                        </h4>
                        <ListGroup variant="flush" className="shadow-sm rounded-3 overflow-hidden">
                            {certificaciones.map((cert, index) => (
                                <ListGroup.Item key={index} className="py-3 d-flex justify-content-between align-items-center list-group-item-action">
                                    <div className="d-flex align-items-center gap-3">
                                        <i className="bi bi-file-earmark-check text-info fs-3"></i>
                                        <div>
                                            <h6 className="mb-0 fw-bold">{cert.title}</h6>
                                            <small className="text-muted">{cert.issuer} • {cert.date}</small>
                                        </div>
                                    </div>

                                    {/* --- INICIO DEL CAMBIO --- */}
                                    <div className="d-flex gap-2">
                                        {cert.imgUrlNet ? (
                                            // Si existe imgUrlNet, mostramos los dos botones de Cisco
                                            <>
                                                <Button
                                                    variant="outline-primary" size="sm" className="rounded-pill"
                                                    onClick={() => handleShowCert("Introduction to Networks", cert.imgUrlNet)}
                                                >
                                                    <i className="bi bi-eye me-1"></i> Networks
                                                </Button>
                                                <Button
                                                    variant="outline-primary" size="sm" className="rounded-pill"
                                                    onClick={() => handleShowCert("Switching and Routing", cert.imgUrlSwitch)}
                                                >
                                                    <i className="bi bi-eye me-1"></i> Switching
                                                </Button>
                                            </>
                                        ) : (
                                            // Si no, dejamos el botón "Ver" normal que ya tenías
                                            <Button
                                                variant="outline-primary" size="sm" className="rounded-pill"
                                                onClick={() => handleShowCert(cert.title, cert.imgUrl)}
                                            >
                                                <i className="bi bi-eye me-1"></i> Ver
                                            </Button>
                                        )}
                                    </div>
                                    {/* --- FIN DEL CAMBIO --- */}

                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </div>
                </Col>

                {/* COLUMNA DERECHA: LOGROS */}
                <Col xs={12} lg={5}>
                    <h4 className="mb-4 border-bottom pb-2 text-secondary">
                        <i className="bi bi-trophy-fill me-2 text-warning"></i>Logros Destacados
                    </h4>
                    <Row className="g-3">
                        {logros.map((logro, index) => (
                            <Col xs={12} key={index}>
                                <Card className="shadow-sm border-0 bg-light h-100 card-hover-effect">
                                    <Card.Body>
                                        <div className="d-flex align-items-center mb-2">
                                            <i className="bi bi-star-fill text-warning me-2"></i>
                                            <Card.Title className="fw-bold mb-0 text-dark h6">{logro.title}</Card.Title>
                                        </div>
                                        <Card.Text className="text-secondary small mb-3">{logro.description}</Card.Text>
                                        <div className="d-flex flex-wrap gap-1">
                                            {logro.tech.map((tech, i) => (
                                                <Badge key={i} bg="dark" className="fw-normal small">{tech}</Badge>
                                            ))}
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>

            {/* MODAL PARA VISUALIZAR CERTIFICADOS */}
            <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
                <Modal.Header closeButton>
                    <Modal.Title className="h6 fw-bold">{currentCert.title}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center p-0">
                    <img
                        src={currentCert.img}
                        alt={`Certificado ${currentCert.title}`}
                        className="img-fluid rounded-bottom"
                        style={{ maxHeight: '80vh', objectFit: 'contain' }}
                    />
                </Modal.Body>
            </Modal>

            {/* Estilos CSS adicionales para el efecto hover (puedes poner esto en tu App.css) */}
            <style>{`
                .card-hover-effect { transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out; }
                .card-hover-effect:hover { transform: translateY(-3px); box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.1) !important; }
            `}</style>
        </Container>
    );
};

export default Education;