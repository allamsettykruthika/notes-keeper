// client/src/components/NoteCard.jsx
import React, { useState } from 'react';
import NoteForm from './NoteForm';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';

const tagColors = {
  work: 'bg-blue-100 text-blue-800',
  personal: 'bg-green-100 text-green-800',
  urgent: 'bg-red-100 text-red-800',
  idea: 'bg-yellow-100 text-yellow-800'
};

function getTagClass(tag) {
  if (!tag) return 'bg-gray-100 text-gray-800';
  const key = tag.toLowerCase();
  if (tagColors[key]) return tagColors[key];
  // deterministic fallback based on first char
  const colors = [
    'bg-pink-100 text-pink-800',
    'bg-indigo-100 text-indigo-800',
    'bg-emerald-100 text-emerald-800',
    'bg-amber-100 text-amber-800',
    'bg-violet-100 text-violet-800'
  ];
  const idx = (key.charCodeAt(0) || 0) % colors.length;
  return colors[idx];
}

export default function NoteCard({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div className="mb-6">
        <NoteForm initial={note} onSave={async (payload) => { await onUpdate(note._id, payload); setEditing(false); }} />
      </div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.18 }}
      className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow hover:shadow-lg transition"
      style={{ width: '100%' }}
    >
      <div className="flex justify-between items-start gap-3">
        <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">{note.title}</h3>
        <div className="flex items-center gap-2">
          <button onClick={() => setEditing(true)} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700">
            <FiEdit2 />
          </button>
          <button onClick={() => onDelete(note._id)} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700 text-red-500">
            <FiTrash2 />
          </button>
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">{note.content}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {(note.tags || []).slice(0,5).map((t, i) => (
          <span key={i} className={`text-xs px-2 py-1 rounded ${getTagClass(t)}`}>{t}</span>
        ))}
      </div>

      <div className="mt-3 text-xs text-gray-400 dark:text-gray-400">Updated {new Date(note.updatedAt).toLocaleString()}</div>
    </motion.div>
  );
}
