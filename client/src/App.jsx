// client/src/App.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import { FiSun, FiMoon } from 'react-icons/fi';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(false);

  // load theme pref
  useEffect(() => {
    const saved = localStorage.getItem('nk-theme');
    if (saved === 'dark') {
      setDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  function toggleDark() {
    const newDark = !dark;
    setDark(newDark);
    if (newDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('nk-theme', newDark ? 'dark' : 'light');
  }

  useEffect(() => { fetchNotes(); }, []);

  async function fetchNotes() {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/notes`);
      setNotes(res.data || []);
    } catch (e) {
      console.error(e);
      alert('Could not fetch notes from server.');
    } finally {
      setLoading(false);
    }
  }

  async function addNote(note) {
    try {
      const res = await axios.post(`${API}/api/notes`, note);
      setNotes(prev => [res.data, ...prev]);
    } catch (e) {
      console.error(e);
      alert('Failed to save note.');
    }
  }

  async function updateNote(id, updated) {
    try {
      const res = await axios.put(`${API}/api/notes/${id}`, updated);
      setNotes(prev => prev.map(n => n._id === id ? res.data : n));
    } catch (e) { console.error(e); alert('Update failed'); }
  }

  async function deleteNote(id) {
    if (!confirm('Delete this note?')) return;
    try {
      await axios.delete(`${API}/api/notes/${id}`);
      setNotes(prev => prev.filter(n => n._id !== id));
    } catch (e) { console.error(e); alert('Delete failed'); }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white dark:from-slate-900 dark:to-slate-800 transition">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-5 shadow-md dark:from-slate-800 dark:to-slate-900">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Notes Keeper</h1>
            <span className="hidden sm:inline text-sm opacity-80">Simple • Fast • Pretty</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleDark}
              aria-label="Toggle theme"
              className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition"
              title="Toggle theme"
            >
              {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <NoteForm onSave={addNote} />
        {loading ? (
          <p className="text-center text-gray-500 dark:text-gray-300">Loading notes…</p>
        ) : (
          <NoteList notes={notes} onUpdate={updateNote} onDelete={deleteNote} />
        )}
      </main>
    </div>
  );
}
