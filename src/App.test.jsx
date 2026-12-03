
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Todolist from './TodoList';

test('add todo and clear todos', () => {
  render(
    <MemoryRouter initialEntries={['/todolist']}>
      <Routes>
        <Route path="/todolist" element={<Todolist />} />
      </Routes>
    </MemoryRouter>
  );

  // Enter description
  const descriptionInput = screen.getByLabelText('Description');

  fireEvent.change(descriptionInput, {
    target: { value: 'Test todo' }
  });

  // Enter date
  const dateInput = screen.getByLabelText('Date');

  fireEvent.change(dateInput, {
    target: { value: '2026-12-02' }
  });

  // Add todo
  fireEvent.click(screen.getByText('Add'));

  expect(screen.getByText('Test todo')).toBeInTheDocument();

  // Clear all todos
  fireEvent.click(screen.getByText('Clear'));

  expect(screen.queryByText('Test todo')).not.toBeInTheDocument();
});
