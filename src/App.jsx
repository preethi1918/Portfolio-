import React from 'react';
import Navbar from './components/Navbar';
import Container from './components/layout/Container';

export function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar />
      <main id="home" className="flex-1 py-16">
        <Container>
          <h1 className="font-serif text-h1 text-navy">Preethi R — Portfolio</h1>
        </Container>
      </main>
    </div>
  );
}

export default App;
