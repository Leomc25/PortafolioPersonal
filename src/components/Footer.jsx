import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';


const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
      <Container>
        <Row className="text-center text-md-start align-items-center">
          {/* Mi Info */}
          <Col md={6} lg={4} className="mb-4 mb-md-0">
            <h5 className="text-uppercase fw-bold text-primary">Leonardo Franko</h5>
            <p className="small text-secondary">
              Bachiller en Ingeniería de Sistemas Computacionales especializado en desarrollo Java y React.
            </p>
          </Col>

          {/* Créditos & Pie */}
          <Col md={3} lg={4} className="mb-4 mb-md-0 text-center">
            <p className="small mb-1 text-secondary">© 2026 Leonardo Franko Mosquera Camacho</p>
            <p className="extra-small text-muted" style={{ fontSize: '0.7rem' }}>Hecho con React & Bootstrap</p>
          </Col>

          {/* Linkedln + Whatsapps + GitHub*/}
          <Col md={3} lg={4} className="text-center text-md-end">
            <h6 className="text-uppercase fw-bold mb-3">Conectemos:</h6>

            {/* 1. Redes Sociales Principales (LinkedIn y GitHub) */}
            <div className="d-flex justify-content-center justify-content-md-end gap-4 mb-3">
              <a href="https://www.linkedin.com/in/leonardo-franko-mosquera-camacho-2478521a1/" target="_blank" rel="noopener noreferrer" className="text-white fs-4 btn-social">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://github.com/Leomc25" target="_blank" rel="noopener noreferrer" className="text-white fs-4 btn-social">
                <i className="bi bi-github"></i>
              </a>
            </div>

            {/* 2. WhatsApps DE PERÚ & ESPAÑA */}
            <div className="d-flex flex-column align-items-center align-items-md-end gap-2">
              <a href="https://wa.me/34652941476" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none small">
                <i className="bi bi-whatsapp text-success me-2"></i>
                WhatsApp <strong>España</strong>
              </a>
              <a href="https://wa.me/51944176569" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none small opacity-75">
                <i className="bi bi-whatsapp me-2"></i>
                WhatsApp <strong>Perú</strong>
              </a>
            </div>
          </Col>

        </Row>
      </Container>
    </footer>
  );
};

export default Footer;