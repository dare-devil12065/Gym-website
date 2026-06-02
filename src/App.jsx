import React, { useState } from 'react';
import './index.css';

import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import Statistics   from './components/Statistics';
import Facility     from './components/Facility';
import Programs     from './components/Programs';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer       from './components/Footer';
import Modal        from './components/Modal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal  = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Navbar       onCtaClick={openModal} />

      <main>
        <Hero         onCtaClick={openModal} />
        <Statistics   />
        <Facility     />
        <Programs     />
        <Testimonials />
        <CallToAction onCtaClick={openModal} />
      </main>

      <Footer onCtaClick={openModal} />

      <Modal isOpen={modalOpen} onClose={closeModal} />
    </>
  );
}
