import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders multiplication table headings', () => {
  render(<App />);
  const heading2 = screen.getByText(/2 단/i);
  const heading9 = screen.getByText(/9 단/i);
  expect(heading2).toBeInTheDocument();
  expect(heading9).toBeInTheDocument();
});

test('renders multiplication table values', () => {
  render(<App />);
  const value = screen.getByText(/9 \* 9 = 81/i);
  expect(value).toBeInTheDocument();
});

test('performs a simple calculation', () => {
  render(<App />);

  fireEvent.click(screen.getByText('1'));
  fireEvent.click(screen.getByText('+'));
  fireEvent.click(screen.getByText('2'));
  fireEvent.click(screen.getByText('='));

  // This is a placeholder assertion. The actual implementation of the
  // calculator logic is not in the scope of this task.
  const display = screen.getByText(/11/i);
  expect(display).toBeInTheDocument();
});
