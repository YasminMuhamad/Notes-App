// Create a NotesList component
// Use Bootstrap or Tailwind grid system
// Display notes in 3 columns on desktop and 1 column on mobile
// Map through notes and render NoteCard for each one
// Pass down delete and edit handlers to NoteCard
import { Row, Col } from 'react-bootstrap';
import NoteCard from './NoteCard';

const NotesList = ({ notes, deleteNote, startEdit }) => {
  return (
    <Row>
      {notes.map((note, index) => (
        <Col key={index} md={4}>
          <NoteCard
            note={note}
            index={index}
            deleteNote={deleteNote}
            startEdit={startEdit}
          />
        </Col>
      ))}
    </Row>
  );
};

export default NotesList;
