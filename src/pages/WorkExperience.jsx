import React from 'react';
import Yo from '../assests/LEONARDO.jpeg'; // Ajusta la ruta según tus carpetas
import { Container, Row, Col, Image, ListGroup, Badge } from 'react-bootstrap';

function MyExperiencePage() {
    return (
        <Container className="mt-5 pt-5">
            <Row className="align-items-center">
                {/* COLUMNA IZQUIERDA: TU FOTO */}
                <Col xs={12} md={4} className="text-center mb-4 mb-md-0">
                    <Image
                        src={Yo} 
                        roundedCircle
                        fluid
                        className="shadow-lg border border-3 border-info"
                        style={{ maxWidth: '420px', height: '580px', objectFit: 'cover' }}
                        alt="Leonardo Franko Mosquera"
                    />
                </Col>

                {/* COLUMNA DERECHA: TUS 3 ÚLTIMAS EXPERIENCIAS */}
                <Col xs={12} md={8}>
                    <h2 className="mb-4 border-bottom pb-2 text-primary">Trayectoria Profesional</h2>

                    <ListGroup variant="flush">
                        {/* Experiencia 1: Casa Andina */}
                        <ListGroup.Item className="py-3 border-0">
                            <div className="d-flex w-100 justify-content-between">
                                <h5 className="mb-1 fw-bold text-dark">
                                    <i className="bi bi-building-fill text-info me-2"></i>
                                    Casa Andina Hoteles
                                </h5>
                                <Badge bg="info">08/25 - 11/25</Badge>
                            </div>
                            <p className="mb-1 text-secondary"><strong>Asistente de TI</strong></p>
                            <small className="text-muted">
                                -Administración de Activos y Ciberseguridad: Gestión del ciclo de vida de dispositivos con Microsoft Intune y protección de endpoints con Cortex XDR
                                asegurando el cumplimiento de normativas corporativas.

                                -Gestión de Datos e Identidad: Administración de bases de datos Oracle y gestión de identidades en entornos Microsoft Azure para garantizar la continuidad operativa.
                                -Optimización de Infraestructura: Supervisión de redes LAN/WLAN y servidores en sedes regionales, coordinando con proveedores y garantizando la sincronización de sistemas críticos.</small>
                        </ListGroup.Item>

                        {/* Experiencia 2: ONG Ubuntu */}
                        <ListGroup.Item className="py-3 border-0">
                            <div className="d-flex w-100 justify-content-between">
                                <h5 className="mb-1 fw-bold text-dark">
                                    <i className="bi bi-tools text-success me-2"></i>
                                    Fractalia
                                </h5>
                                <Badge bg="secondary">07/23 - 06/25</Badge>
                                 
                            </div>
                            <p className="mb-1 text-secondary"><strong>Soporte Técnico N1 & Observabilidad DC</strong></p>
                            <small className="text-muted">
                                -Gestión ITSM Internacional: Administración de incidentes y requerimientos bajo estándares de calidad para clientes como DUOC Chile, utilizando ServiceNow, Remedy y Helix.
                                -Infraestructura y Networking: Diagnóstico de conectividad (Capa 2 y Capa 3) y monitoreo de salud de servidores, enlaces y máquinas virtuales en Data Centers críticos o en dependencia de clientes.
                                -Monitoreo y Análisis de Datos: Control operativo de métricas mediante Grafana para el cumplimiento de SLAs y atención a clientes de alta prioridad (Hypercare).
                                -Cloud & Liderazgo Técnico: Administración de servicios en Huawei Cloud y Microsoft Tenants, además de liderar la capacitación técnica de nuevos equipos de soporte.</small>
                        </ListGroup.Item>

                        {/* Experiencia 3: Telecomunicaciones / Otros */}
                        <ListGroup.Item className="py-3 border-0">
                            <div className="d-flex w-100 justify-content-between">
                                <h5 className="mb-1 fw-bold text-dark">
                                    <i className="bi bi-headset text-primary me-2"></i>
                                    GSS Vodafone Loyalty
                                </h5>
                                <Badge bg="secondary">08/21 - 1/23</Badge>
                            </div>
                            <p className="mb-1 text-secondary"><strong>BackOffice</strong></p>
                            <small className="text-muted">
                                -Atención telefónica para casos comerciales relacionados con facturación, problemas
                                técnicos y otras consultas/solicitudes.
                                -Seguimiento a clientes de FCR (Resolución en la Primera Llamada) mediante llamadas
                                programadas para validar operatividad de servicios
                            </small>
                        </ListGroup.Item>

                        <ListGroup.Item className="py-3 border-0">
                            <div className="d-flex w-100 justify-content-between">
                                <h5 className="mb-1 fw-bold text-dark">
                                    <i className="bi bi-headset text-primary me-2"></i>
                                    Otras Experiencias
                                </h5>
                                <Badge bg="secondary">06/16 - 07/21</Badge>
                            </div>
                            <p className="mb-1 text-secondary"><strong>Asesor de Servicios CallCenter</strong></p>
                            <small className="text-muted">
                                -Experiencia en Atención al Cliente en Konecta, SCI y Atento. Desarrollo de habilidades en
                                comunicación asertiva, negociación y resolución de conflictos.
                            </small>
                        </ListGroup.Item>

                        <ListGroup.Item className="py-3 border-0">
                            <div className="d-flex w-100 justify-content-between">
                                <h5 className="mb-1 fw-bold text-dark">
                                    <i className="bi bi-laptop text-primary me-2"></i>
                                    Voluntariado en ONG Ubuntu Jv
                                </h5>
                                 
                                <Badge bg="secondary">04/23 - 12/23</Badge>
                            </div>
                            <p className="mb-1 text-secondary"><strong>Practicante PreProfesional en Ing de Sistemas</strong></p>
                            <small className="text-muted">
                                • Gestión de usuarios y herramientas colaborativas en Microsoft Azure y Office 365.
                                • Apoyo y desarrollo del sitio web institucional usando HTML, CSS y JavaScript.
                            </small>
                        </ListGroup.Item>



                    </ListGroup>







                </Col>
            </Row>
        </Container >
    );
}

export default MyExperiencePage;