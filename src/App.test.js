import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('renders App component with Counter', () => {
  render(<App />);
  const counterTitle = screen.getByRole('heading', { level: 1 });
  expect(counterTitle).toBeInTheDocument();
  expect(counterTitle).toHaveTextContent('Contador');
});
