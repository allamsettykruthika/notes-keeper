// client/src/components/NoteList.jsx
import React from 'react';
import NoteCard from './NoteCard';

export default function NoteList({ notes = [], onUpdate, onDelete }) {
  if (!notes.length) {
    return <p className="text-center text-gray-500 dark:text-gray-300">No notes yet — add one above!</p>;
  }

  return (
    // Use columns for masonry effect; Tailwind classes for responsive behavior
    <div className="mt-8 note-masonry">
      <div className="w-full" style={{ columnCount: 1 }}>
        {/* We'll control responsive column count using Tailwind utilities via wrapper divs */}
        <div className="hidden sm:block">
          <div className="sm:columns-2 lg:columns-3">
            {notes.map(n => (
              <div key={n._id} className="note-card mb-6">
                <NoteCard note={n} onUpdate={onUpdate} onDelete={onDelete} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile single column fallback */}
        <div className="sm:hidden">
          {notes.map(n => (
            <div key={n._id} className="note-card mb-6">
              <NoteCard note={n} onUpdate={onUpdate} onDelete={onDelete} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
