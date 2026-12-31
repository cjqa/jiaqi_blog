import { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { createNote, deleteNote, fetchNotes } from '../../api/noteApi';
import NoteForm from '../../components/NoteForm/NoteForm';
import './Notes.css';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  async function loadNotes() {
    try {
      setNotes(await fetchNotes());
      setError('');
    } catch (cause) {
      setError(cause.message);
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleCreate(event) {
    event.preventDefault();

    if (!content.trim()) return;

    try {
      const created = await createNote({ content });
      setNotes((current) => [created, ...current]);
      setContent('');
      setIsCreating(false);
      setError('');
    } catch (cause) {
      setError(cause.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteNote(id);
      setNotes((current) => current.filter((note) => note.id !== id));
      setError('');
    } catch (cause) {
      setError(cause.message);
    }
  }

  return (
    <section className="notes-page">
      <div className="notes-toolbar">
        <button
          className="notes-add-button"
          type="button"
          onClick={() => setIsCreating(true)}
        >
          <Plus size={20} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {error && <p className="notes-error" role="alert">{error}</p>}

      {isCreating && (
        <NoteForm
          content={content}
          onChange={setContent}
          onCancel={() => setIsCreating(false)}
          onSubmit={handleCreate}
        />
      )}

      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="notes-empty">还没有学习记录</p>
        ) : notes.map((note) => (
          <article className="note-item" key={note.id}>
            <div>
              <p className="note-content">{note.content}</p>
              {note.created_at && (
                <time className="note-time">
                  {new Date(note.created_at).toLocaleString('zh-CN')}
                </time>
              )}
            </div>
            <button
              className="note-delete"
              type="button"
              onClick={() => handleDelete(note.id)}
              aria-label="删除笔记"
            >
              <Minus size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
