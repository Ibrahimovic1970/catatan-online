import { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFetch } from './hooks/useFetch';
import { NoteForm } from './components/NoteForm';
import { NoteCard } from './components/NoteCard';
import { Spinner } from './components/Spinner';

import './styles/index.css';
import './styles/animations.css';

// Tidak ada URL API sungguhan, tapi kita gunakan placeholder
const API_URL = '/notes'; // Hanya simbolik

// Daftarkan ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [editingNote, setEditingNote] = useState(null);
  const containerRef = useRef(null);

  // Gunakan useFetch yang membaca dari localStorage
  const { data: notes = [], loading, error, mutate } = useFetch(API_URL);

  // Animasi saat scroll
  useEffect(() => {
    if (!containerRef.current || loading) return;

    if (!gsap.plugins.scrollTrigger) {
      console.warn('ScrollTrigger tidak terdaftar');
      return;
    }

    const animation = gsap.from('.fade-up', {
      opacity: 1,
      y: 40,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        once: true,
      },
    });

    return () => {
      animation.scrollTrigger?.kill();
      animation.kill();
    };
  }, [loading]);

  // Tambah catatan
  const handleAddNote = (noteData) => {
    const newNote = {
      ...noteData,
      id: uuidv4(),
    };
    mutate(newNote, 'POST');
  };

  // Update catatan
  const handleUpdateNote = (noteData) => {
    if (!editingNote) return;
    const updatedNote = { ...noteData, id: editingNote.id };
    const updatedNotes = [updatedNote, ...notes.filter((n) => n.id !== editingNote.id)];
    mutate(updatedNotes, 'PUT');
    setEditingNote(null);
  };

  // Hapus catatan
  const handleDelete = (id) => {
    mutate({ id }, 'DELETE');
  };

  const isFormVisible = !!editingNote || notes.length === 0;

  if (error) {
    return (
      <div className="container text-red-600 p-4">
        <h1>❌ Kesalahan: {error}</h1>
        <button onClick={() => window.location.reload()} className="mt-2 bg-red-500 text-white px-4 py-2 rounded">
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="container" ref={containerRef}>
        <h1 className="fade-up text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          📝 Aplikasi Catatan Online
        </h1>

        {loading && <Spinner />}

        {isFormVisible && (
          <NoteForm
            initialNote={editingNote || undefined}
            onSubmit={editingNote ? handleUpdateNote : handleAddNote}
            onCancel={() => setEditingNote(null)}
          />
        )}

        {!isFormVisible && (
          <button
            onClick={() =>
              setEditingNote({ id: '', title: '', content: '', createdAt: '', updatedAt: '' })
            }
            className="fade-up bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg mb-8 font-medium shadow transition"
          >
            + Tambah Catatan
          </button>
        )}

        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={() => setEditingNote(note)}
              onDelete={() => handleDelete(note.id)}
              className="fade-up"
            />
          ))}
        </div>

        {notes.length === 0 && !isFormVisible && !loading && (
          <p className="text-center text-gray-500 mt-8 fade-up">
            🗂️ Belum ada catatan. Tambahkan satu sekarang!
          </p>
        )}
      </div>
    </div>
  );
}