// Main App component
// Import NoteForm and NotesList
// Manage notes state with useState
// Add functions: addNote, deleteNote, startEdit, updateNote
// Track editing state: selectedNote + selectedIndex
// Add header with title "Notes App"
// Add counter showing total number of notes
// Use useEffect to save notes to localStorage whenever notes change
// Load notes from localStorage when the app first mounts
import { useState, useEffect } from 'react';
import { Container, Row, Col, Navbar, Badge } from 'react-bootstrap';
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';

const App = () => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem('notes'));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    setNotes([...notes, note]);
  };

  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };

  const startEdit = (note, index) => {
    setSelectedNote(note);
    setSelectedIndex(index);
  };

  const updateNote = (index, updatedNote) => {
    const newNotes = notes.map((note, i) =>
      i === index ? updatedNote : note
    );
    setNotes(newNotes);
    setSelectedNote(null);
    setSelectedIndex(null);
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand>Notes App</Navbar.Brand>
          <Badge bg="light" text="dark">
            {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
          </Badge>
        </Container>
      </Navbar>
      <Container>
        <Row className="mb-4">
          <Col>
            <NoteForm
              addNote={addNote}
              updateNote={updateNote}
              editingNote={selectedNote}
              editingIndex={selectedIndex}
            />
          </Col>
        </Row>
        <NotesList notes={notes} deleteNote={deleteNote} startEdit={startEdit} />
      </Container>
    </>
  );
};

export default App;