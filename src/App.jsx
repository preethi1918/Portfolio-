import React from 'react';
import Container from './components/layout/Container';
import Button from './components/ui/Button';

export function App() {
  return (
    <main className="min-h-screen py-16">
      <Container>
        <h1 className="text-3xl font-semibold">Preethi R — Portfolio Foundation</h1>
        <p className="mt-3 text-base">
          Reusable React, Vite, and Tailwind CSS architecture initialized.
        </p>
        <div className="mt-6">
          <Button variant="primary" size="md">
            Foundation Ready
          </Button>
        </div>
      </Container>
    </main>
  );
}

export default App;
