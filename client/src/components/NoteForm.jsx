import React, { useState } from 'react';

export default function NoteForm({ onSave, initial }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [content, setContent] = useState(initial?.content || '');
  const [tags, setTags] = useState(initial?.tags?.join(', ') || '');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return alert('Title is required');
    setSaving(true);
    const payload = {
      title: title.trim(),
      content: content.trim(),
      tags: tags.split(',').map(t => t.trim()).filter(Boolean)
    };
    await onSave(payload);
    setTitle(''); setContent(''); setTags('');
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
      <div className="flex gap-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" className="flex-1 border rounded px-3 py-2" />
        <input value={tags} onChange={(e)=>setTags(e.target.value)} placeholder="Tags (comma separated)" className="w-64 border rounded px-3 py-2" />
      </div>
      <textarea value={content} onChange={(e)=>setContent(e.target.value)} placeholder="Write your note..." className="w-full mt-4 border rounded px-3 py-2 h-28"></textarea>
      <div className="flex justify-end mt-4">
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">{saving ? 'Saving...' : 'Save Note'}</button>
      </div>
    </form>
  );
}
 
