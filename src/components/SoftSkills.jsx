import React from 'react';
import { Modal, Button, Badge } from 'react-bootstrap';

function SoftSkills({ show, onHide }) {
  return (
    <Modal show={show} onHide={onHide} centered size="md">
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold text-primary">
          Habilidades Blandas
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center p-4">
        <p className="fs-5 mb-4">
          Responsabilidad, trabajo en equipo, adaptabilidad al cambio y excelente orientación al servicio del usuario.
        </p>
        <div className="d-flex flex-wrap gap-2 justify-content-center">
          <Badge bg="primary">Pensamiento Analítico, Resolución de Problemas</Badge>
          <Badge bg="secondary">Gestión del Tiempo</Badge>
          <Badge bg="success">Trabajo en Equipo, Aprendizaje Autónomo</Badge>
          <Badge bg="info">Adaptabilidad, Comunicación Asertiva</Badge>
          <Badge bg="dark">Servicio al Usuario</Badge>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cerrar</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default SoftSkills;