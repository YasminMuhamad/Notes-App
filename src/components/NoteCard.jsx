// Create a NoteCard component
// Display a single note inside a Bootstrap/Tailwind card
// Show title and content
// Add a delete button that calls onDelete(index)
// Add an edit button that calls onStartEdit(note, index)
import { Card, Button } from 'react-bootstrap';

const NoteCard = ({ note, index, deleteNote, startEdit }) => {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{note.title}</Card.Title>
        <Card.Text>{note.content}</Card.Text>
        <Button variant="danger" onClick={() => deleteNote(index)}>
          Delete
        </Button>
        <Button variant="warning" onClick={() => startEdit(note, index)}>
          Edit
        </Button>
      </Card.Body>
    </Card>
  );
};

export default NoteCard;
