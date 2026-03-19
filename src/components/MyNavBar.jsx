import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Container, Nav, NavDropdown, Breadcrumb } from 'react-bootstrap';

function MyNavBar({ onShowSkills }) {
    return (
        <>
            <Navbar expand="lg" className="bg-dark navbar-dark sticky-top">
                <Container>
                    <Navbar.Brand as={Link} to="/">Leonardo Franko Mosquera Camacho</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="ms-auto">

                            <Nav.Link as={Link} to="/experiencia">Experiencia</Nav.Link>
                            <Nav.Link as={Link} to="/estudios">Estudios & Logros</Nav.Link>



                            <NavDropdown title="Más Sobre Mi" id="basic-nav-dropdown">
                                <NavDropdown.Item as={Link} to="/proyectos">
                                    <i className="bi bi-code-slash me-2"></i>Proyectos Realizados
                                </NavDropdown.Item>


                                <NavDropdown.Item onClick={onShowSkills}>
                                    Habilidades Blandas
                                </NavDropdown.Item>

                            </NavDropdown>


                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <Container className="mt-3">
                <Breadcrumb>

                </Breadcrumb>
            </Container>


        </>
    );




}

export default MyNavBar;
