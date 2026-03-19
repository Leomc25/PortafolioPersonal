import React from 'react';
import { Accordion, Container } from 'react-bootstrap';
function MyExperience({activeKey, onToggle }) {
    return (
        <Container id="detalles" className='mt-5 mb-5'>
            <h2 className='text-center mb-4'>Información</h2>
            <Accordion activeKey={activeKey} onSelect={(k) => onToggle(k)} flush>
                <Accordion.Item eventKey='0'>
                    <Accordion.Header>
                        <i className='bi bi-person-vcard me-2 text-primary'></i>
                        <strong>Más sobre mi perfil</strong>
                    </Accordion.Header>
                    <Accordion.Body>
                        Tengo 28 años y soy un apasionado de la tecnología desde mis 9 años.
                        Mi fascinación por este mundo nació con los videojuegos, lo que despertó en mí una curiosidad
                        constante por entender cómo funcionan las cosas 'mediante la lógica de Software'.
                        Me considero una persona extrovertida y comunicativa, algo que me permite integrarme con facilidad
                        en equipos de trabajo.En el día a día, me destaca mi compromiso con la calidad:
                        soy meticuloso al seguir procesos establecidos, pero cuento con la seguridad y resolutividad necesarias
                        para tomar la iniciativa o decisiones cuando surge un desafío inesperado.
                        Fuera del entorno digital, encuentro mi equilibrio practicando y siguiendo deportes, lo que refuerza mi disciplina y mentalidad competitiva.
                    </Accordion.Body>

                </Accordion.Item>

                <Accordion.Item eventKey="1">
                    <Accordion.Header>
                        <i className="bi bi-briefcase-fill me-2 text-success"></i>
                        <strong>Perfil Laboral</strong>
                    </Accordion.Header>
                    <Accordion.Body>
                        Bachiller en Ingeniería de Sistemas con experiencia en desarrollo backend con Java
                        (Spring Boot/Spring), FrontEnd con Angular & React y soporte IT.
                        Cuento con experiencia en monitorización de infraestructuras y BDs con herramientas como SolarWinds,
                        Grafana y TrueSight basadas en las normativas de ITIL/ITSM como en gestión de incidencias.
                        Poseo Experiencia en administración de identidades con Azure AD,Microsoft Administrador y gestión de endpoints
                        con Microsoft Intune y cumplimiento de SLA en entornos corporativos.
                    </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="2">
                    <Accordion.Header>
                        <i className="bi bi-gear-fill me-2 text-info"></i>
                        <strong>Habilidades o Conocimientos Técnicos</strong>
                    </Accordion.Header>
                    <Accordion.Body>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                            <li className="mb-2">
                                <strong>Desarrollo Web:</strong> Java 17, Spring/Spring Boot, MicroServicios, Rest API,
                                Spring Security, React, Angular, JSX, HTML5, CSS3.
                            </li>
                            <li className="mb-2">
                                <strong>Desarrollo de escritorio:</strong> C++, C#, Python.
                            </li>
                            <li className="mb-2">
                                <strong>Bases de Datos:</strong> MySQL, SQL Server, MongoDB, Power BI (Visualización), Oracle.
                            </li>
                            <li className="mb-2">
                                <strong>Sistemas & Virtualización:</strong> Win Server, Linux (Ubuntu, Centos7, Kali), VirtualBox.
                            </li>
                            <li className="mb-2">
                                <strong>Monitoreo & Gestión IT:</strong> Remedy, ITSM Helix, Grafana, Truesight, Solarwinds, iTop.
                            </li>
                            <li className="mb-2">
                                <strong>Análisis & Diseño:</strong> IBM Rational, Modelio, Star UML, Visio.
                            </li>
                            <li className="mb-2">
                                <strong>Cloud e Infraestructura:</strong> Azure AD, Microsoft Administrator, Intune, Cortex XDR, Cloud Computing.
                            </li>

                        </ul>



                    </Accordion.Body>
                </Accordion.Item>

            </Accordion>
        </Container>
    );

}
export default MyExperience;