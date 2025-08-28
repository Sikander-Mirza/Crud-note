import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Modal } from "bootstrap";

const API = "https://task-crypto.vercel.app/api/note";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedNote, setSelectedNote] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addModalEl = useRef(null);
  const editModalEl = useRef(null);

  const showAddModal = () => {
    setSelectedNote(null);
    setTitle("");
    setContent("");
    Modal.getOrCreateInstance(addModalEl.current).show();
  };
  const hideAddModal = () => Modal.getOrCreateInstance(addModalEl.current).hide();

  const showEditModal = (note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
    Modal.getOrCreateInstance(editModalEl.current).show();
  };
  const hideEditModal = () => Modal.getOrCreateInstance(editModalEl.current).hide();

  const loadNotes = async () => {
    const { data } = await axios.get(API);
    setNotes(data);
  };

  useEffect(() => {
    loadNotes().catch(console.error);
  }, []);

  const handleCreate = async () => {
    if (!title.trim() || !content.trim()) return;
    await axios.post(API, { title, content });
    hideAddModal();
    await loadNotes();
  };

  const handleUpdate = async () => {
    if (!selectedNote) return;
    await axios.put(`${API}/${selectedNote._id}`, { title, content });
    hideEditModal();
    await loadNotes();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this note?")) return;
    await axios.delete(`${API}/${id}`);
    await loadNotes();
  };

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-5" style={{marginTop:"10rem"}}>
      {/* Header */}
      <div className="d-flex gap-2 align-items-center mb-4">
        <h2 className="fw-bold text-dark m-0">MERN Notes</h2>
        <div className="ms-auto d-flex gap-2">
          <input
            className="form-control modern-input"
            style={{ width: 300 }}
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn modern-btn-primary" onClick={showAddModal}>
            ➕ Add
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card shadow-sm modern-card">
        <div className="card-body p-0">
          <table className="table align-middle mb-0 modern-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Content</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length ? (
                filtered.map((n, i) => (
                  <tr key={n._id}>
                    <td>{i + 1}</td>
                    <td className="fw-semibold">{n.title}</td>
                    <td>{n.content}</td>
                    <td className="text-muted small">
                      {new Date(n.createdAt).toLocaleString()}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm modern-btn-warning"
                          onClick={() => showEditModal(n)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-sm modern-btn-danger"
                          onClick={() => handleDelete(n._id)}
                        >
                          🗑 Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted py-4">
                    No notes found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD MODAL */}
      <div ref={addModalEl} className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content modern-card">
            <div className="modal-header">
              <h5 className="modal-title fw-bold">Add Note</h5>
              <button className="btn-close" data-bs-dismiss="modal" />
            </div>
            <div className="modal-body">
              <input
                className="form-control modern-input mb-2"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="form-control modern-input"
                rows="4"
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="modal-footer">
              <button className="btn modern-btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button className="btn modern-btn-primary" onClick={handleCreate}>
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* EDIT MODAL */}
      <div ref={editModalEl} className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content modern-card">
            <div className="modal-header">
              <h5 className="modal-title fw-bold">Update Note</h5>
              <button className="btn-close" data-bs-dismiss="modal" />
            </div>
            <div className="modal-body">
              <input
                className="form-control modern-input mb-2"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="form-control modern-input"
                rows="4"
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="modal-footer">
              <button className="btn modern-btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button className="btn modern-btn-success" onClick={handleUpdate}>
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
