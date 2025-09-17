// Write Jest + React Testing Library tests
// Test addNote: adding valid note increases list, adding empty note shows error
// Test deleteNote: clicking delete removes note
// Test editNote: clicking edit fills form, updating note changes list
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import App from '../App';

describe('Notes App', () => {
  test('addNote: adding valid note increases list', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter note');
    const addButton = screen.getByText('Add Note');
    fireEvent.change(input, { target: { value: 'Test Note' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Test Note')).toBeInTheDocument();
  });

  test('addNote: adding empty note shows error', () => {
    render(<App />);
    const addButton = screen.getByText('Add Note');
    fireEvent.click(addButton);
    expect(screen.getByText('Please enter a note')).toBeInTheDocument();
  });

  test('deleteNote: clicking delete removes note', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter note');
    const addButton = screen.getByText('Add Note');
    fireEvent.change(input, { target: { value: 'Test Note' } });
    fireEvent.click(addButton);
    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);
    expect(screen.queryByText('Test Note')).not.toBeInTheDocument();
  });

  test('editNote: clicking edit fills form', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter note');
    const addButton = screen.getByText('Add Note');
    fireEvent.change(input, { target: { value: 'Test Note' } });
    fireEvent.click(addButton);
    const editButton = screen.getByText('Edit');
    fireEvent.click(editButton);
    expect(screen.getByDisplayValue('Test Note')).toBeInTheDocument();
  });

  test('editNote: updating note changes list', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Enter note');
    const addButton = screen.getByText('Add Note');
    fireEvent.change(input, { target: { value: 'Test Note' } });
    fireEvent.click(addButton);
    const editButton = screen.getByText('Edit');
    fireEvent.click(editButton);
    fireEvent.change(input, { target: { value: 'Updated Note' } });
    const updateButton = screen.getByText('Update Note');
    fireEvent.click(updateButton);
    expect(screen.getByText('Updated Note')).toBeInTheDocument();
  });
});