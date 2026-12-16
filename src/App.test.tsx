import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders the app root', () => {
  const { container } = render(<App />);
  expect(container.querySelector('.App')).toBeInTheDocument();
});
