import { useState, useEffect } from "react";

const NoteForm = ({ onSave, selectedNote, clearSelection }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title);
      setContent(selectedNote.content);
    }
  }, [selectedNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Both fields required");

    onSave({ title, content, _id: selectedNote?._id });

    setTitle("");
    setContent("");
    clearSelection();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <textarea
          className="form-control"
          rows="3"
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary me-2">
        {selectedNote ? "Update Note" : "Add Note"}
      </button>
      {selectedNote && (
        <button type="button" className="btn btn-secondary" onClick={clearSelection}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default NoteForm;
