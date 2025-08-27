import { render, screen } from '@testing-library/react';
import ValueCard from './ValueCard.jsx';

test('рендерит заголовок и описание', () => {
  render(<ValueCard title="Надёжность" desc="Всегда стабильно" />);
  expect(screen.getByRole('heading', { name: 'Надёжность' })).toBeInTheDocument();
  expect(screen.getByText('Всегда стабильно')).toBeInTheDocument();
});
