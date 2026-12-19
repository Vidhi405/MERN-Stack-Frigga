import { useEffect, useState } from "react";
import axios from "axios";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchNotes = async () => {
    const res = await axios.get("/api/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (note) => {
    await axios.post("/api/notes", note);
    fetchNotes();
  };

  const updateNote = async (id, note) => {
    await axios.put(`/api/notes/${id}`, note);
    fetchNotes();
    setEditing(null);
  };

  const deleteNote = async (id) => {
    await axios.delete(`/api/notes/${id}`);
    fetchNotes();
  };

  return (
    <div className="app">
      <h1>📝 Notes Manager</h1>
      <NoteForm
        onSave={addNote}
        onUpdate={updateNote}
        editing={editing}
        setEditing={setEditing}
      />
      <NoteList notes={notes} onEdit={setEditing} onDelete={deleteNote} />
    </div>
  );
}

export default App;