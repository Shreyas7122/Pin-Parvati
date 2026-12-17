import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import JournalPage from './pages/JournalPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <main style={{ flex: 1 }}>
        <Routes>
          {/* Root Routes */}
          <Route path="/" element={<JournalPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Subpath Aliases (e.g. pin-parvati / Pin-Parvati) */}
          <Route path="/pin-parvati" element={<JournalPage />} />
          <Route path="/pin-parvati/about" element={<AboutPage />} />
          <Route path="/Pin-Parvati" element={<JournalPage />} />
          <Route path="/Pin-Parvati/about" element={<AboutPage />} />

          {/* Catch-all fallback (also catches old /writeup links) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <Lightbox />
    </div>
  );
}
