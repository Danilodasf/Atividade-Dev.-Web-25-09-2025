import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Counter from './Counter';

describe('Counter Component', () => {
  beforeEach(() => {
    render(<Counter />);
  });

  test('renders counter with initial value of 0', () => {
    const counterValue = screen.getByTestId('counter-value');
    expect(counterValue).toBeInTheDocument();
    expect(counterValue).toHaveTextContent('0');
  });

  test('renders all buttons', () => {
    const incrementBtn = screen.getByTestId('increment-btn');
    const decrementBtn = screen.getByTestId('decrement-btn');
    const resetBtn = screen.getByTestId('reset-btn');

    expect(incrementBtn).toBeInTheDocument();
    expect(decrementBtn).toBeInTheDocument();
    expect(resetBtn).toBeInTheDocument();
  });

  test('increments counter when increment button is clicked', () => {
    const incrementBtn = screen.getByTestId('increment-btn');
    const counterValue = screen.getByTestId('counter-value');

    fireEvent.click(incrementBtn);
    expect(counterValue).toHaveTextContent('1');

    fireEvent.click(incrementBtn);
    expect(counterValue).toHaveTextContent('2');
  });

  test('decrements counter when decrement button is clicked', () => {
    const decrementBtn = screen.getByTestId('decrement-btn');
    const counterValue = screen.getByTestId('counter-value');

    fireEvent.click(decrementBtn);
    expect(counterValue).toHaveTextContent('-1');

    fireEvent.click(decrementBtn);
    expect(counterValue).toHaveTextContent('-2');
  });

  test('resets counter to 0 when reset button is clicked', () => {
    const incrementBtn = screen.getByTestId('increment-btn');
    const resetBtn = screen.getByTestId('reset-btn');
    const counterValue = screen.getByTestId('counter-value');

    // Increment counter first
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    expect(counterValue).toHaveTextContent('3');

    // Reset counter
    fireEvent.click(resetBtn);
    expect(counterValue).toHaveTextContent('0');
  });

  test('handles multiple operations correctly', () => {
    const incrementBtn = screen.getByTestId('increment-btn');
    const decrementBtn = screen.getByTestId('decrement-btn');
    const resetBtn = screen.getByTestId('reset-btn');
    const counterValue = screen.getByTestId('counter-value');

    // Complex sequence of operations
    fireEvent.click(incrementBtn); // 1
    fireEvent.click(incrementBtn); // 2
    fireEvent.click(decrementBtn); // 1
    fireEvent.click(incrementBtn); // 2
    fireEvent.click(incrementBtn); // 3

    expect(counterValue).toHaveTextContent('3');

    fireEvent.click(resetBtn); // 0
    expect(counterValue).toHaveTextContent('0');

    fireEvent.click(decrementBtn); // -1
    fireEvent.click(decrementBtn); // -2
    expect(counterValue).toHaveTextContent('-2');
  });

  test('button text content is correct', () => {
    const incrementBtn = screen.getByTestId('increment-btn');
    const decrementBtn = screen.getByTestId('decrement-btn');
    const resetBtn = screen.getByTestId('reset-btn');

    expect(incrementBtn).toHaveTextContent('+');
    expect(decrementBtn).toHaveTextContent('-');
    expect(resetBtn).toHaveTextContent('Reset');
  });

  test('renders title correctly', () => {
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent('Contador');
  });
});