// Create a React component with a form
// Fields: title, content
// Validate that title and content are not empty
// Use Bootstrap or TailwindCSS for styling
// Clear the form after adding a note
// Show error message if fields are empty
// Show success message when note is added or updated
// Support editing: if editingNote is passed, prefill inputs and allow saving updates
import { useState, useEffect } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';

const NoteForm = ({ addNote, updateNote, editingNote, editingIndex }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    const note = { title, content };
    if (editingNote) {
      updateNote(editingIndex, note);
    } else {
      addNote(note);
    }
    setSuccess('Note added successfully!');
    setTitle('');
    setContent('');
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      <Form.Group controlId="formTitle">
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </Form.Group>
      <Form.Group controlId="formContent">
        <Form.Label>Content</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Enter note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        {editingNote ? 'Update Note' : 'Add Note'}
      </Button>
    </Form>
  );
};

export default NoteForm;
