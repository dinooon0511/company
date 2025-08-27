import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import JobOpenings from './JobOpenings.jsx';

beforeEach(() => {
  vi.restoreAllMocks();
});

test('показывает лоудер при монтировании', () => {
  vi.spyOn(global, 'fetch').mockImplementation(() => new Promise(() => {}));
  render(<JobOpenings />);
  const btn = screen.getByRole('button', { name: /loading…/i });
  expect(btn).toBeDisabled();
});

test('успех: рендерит карточки и фильтрует по поиску', async () => {
  vi.spyOn(global, 'fetch').mockResolvedValue({
    ok: true,
    json: async () => ({
      products: [
        { id: 1, title: 'Frontend Dev', brand: 'Web', price: 1000, description: 'Build UIs' },
        { id: 2, title: 'Backend Dev', brand: 'Platform', price: 1100, description: 'APIs' },
      ],
    }),
  });

  render(<JobOpenings />);

  expect(await screen.findByText('Frontend Dev')).toBeInTheDocument();
  expect(screen.getByText('Backend Dev')).toBeInTheDocument();

  const input = screen.getByRole('textbox', { name: /поиск вакансий/i });
  await userEvent.type(input, 'front');
  expect(screen.getByText('Frontend Dev')).toBeInTheDocument();
  expect(screen.queryByText('Backend Dev')).not.toBeInTheDocument();

  await userEvent.clear(input);
  await userEvent.type(input, 'zzzz');
  expect(screen.getByText('Ничего не найдено')).toBeInTheDocument();
});

test('ошибка и повторная попытка', async () => {
  const fetchMock = vi.spyOn(global, 'fetch');

  fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });

  fetchMock.mockResolvedValueOnce({
    ok: true,
    json: async () => ({
      products: [{ id: 3, title: 'QA Engineer', brand: 'QA', price: 800, description: 'Tests' }],
    }),
  });

  render(<JobOpenings />);

  expect(await screen.findByText(/не удалось загрузить вакансии/i)).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: /повторить попытку/i }));
  expect(await screen.findByText('QA Engineer')).toBeInTheDocument();
});
