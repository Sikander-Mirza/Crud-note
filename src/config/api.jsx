import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:p000/api", // backend URL
});

export const fetchNotes = () => API.get("/note");
export const createNote = (newNote) => API.post("/note", newNote);
export const updateNote = (id, updatedNote) => API.put(`/note/${id}`, updatedNote);
export const deleteNote = (id) => API.delete(`/note/${id}`);
