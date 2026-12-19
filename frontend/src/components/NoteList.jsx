export default function NoteList({ notes, onEdit, onDelete }) {
  if (!notes.length) return <p className="empty">No notes yet. Add one!</p>;

  return (
    <div className="note-list">
      {notes.map((note) => (
        <div key={note._id} className="note-card">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <div className="actions">
            <button onClick={() => onEdit(note)}>Edit</button>
            <button onClick={() => onDelete(note._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}