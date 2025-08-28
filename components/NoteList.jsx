const NoteList = ({ notes, onEdit, onDelete }) => {
  if (notes.length === 0) {
    return <p className="text-muted text-center">No notes found</p>;
  }

  return (
    <div className="row">
      {notes.map((note) => (
        <div key={note._id} className="col-md-4 mb-3">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{note.title}</h5>
              <p className="card-text flex-grow-1">{note.content}</p>
              <small className="text-muted">
                {new Date(note.createdAt).toLocaleString()}
              </small>
              <div className="mt-3 d-flex justify-content-between">
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => onEdit(note)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onDelete(note._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;
