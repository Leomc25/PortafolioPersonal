import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MyNavBar from './components/MyNavBar';
import MyHero from './components/MyHero';
import SoftSkills from './components/SoftSkills';
import MyExperience from './components/MyExperience';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import MyHome from './pages/MyHome';
import WorkExperience from './pages/WorkExperience';
import Education from './pages/Education';
import Projects from './pages/Projects';
import './App.css';
import Footer from './components/Footer';



function App() {

  //const [activeKey, setActiveKey] = useState(null);

  const [showModal, setShowModal] = useState(false); //Estado para el MODAL, para el POP UP DE Hab Blandas

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
      <MyNavBar onShowSkills={() => setShowModal(true)} />

      <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<MyHome />} />
            <Route path="/experiencia" element={<WorkExperience />} />
            <Route path="/estudios" element={<Education />} />
            <Route path="/proyectos" element={<Projects />} />
          </Routes>
        </main>
        <SoftSkills show={showModal} onHide={() => setShowModal(false)} />

          <Footer />
          </div>
    </Router>


  );
}

export default App;
