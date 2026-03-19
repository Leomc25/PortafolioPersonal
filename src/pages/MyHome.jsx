import React, { useState } from 'react';
import MyHero from '../components/MyHero';
import MyExperience from '../components/MyExperience';

function MyHome() {
  const [activeKey, setActiveKey] = useState(null);

  return (
    <main className="container mt-5">
      <h1 className="text-center">Bienvenido a mi Portafolio</h1>
      <p className="text-center text-muted">Bachiller en Ingeniería de Sistemas</p>

      <MyHero onButtonClick={setActiveKey} />
      <MyExperience activeKey={activeKey} onToggle={setActiveKey} />
    </main>
  );
}

export default MyHome;