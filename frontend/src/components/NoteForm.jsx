import { useEffect, useState } from "react";

export default function NoteForm({ onSave, onUpdate, editing, setEditing }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setContent(editing.content);
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    if (editing) {
      onUpdate(editing._id, { title, content });
    } else {
      onSave({ title, content });
    }
    setTitle("");
    setContent("");
    setEditing(null);
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
      />
      <button type="submit">{editing ? "Update" : "Add"} Note</button>
    </form>
  );
}