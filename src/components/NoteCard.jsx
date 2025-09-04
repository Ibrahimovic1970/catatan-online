export function NoteCard({ note, onEdit, onDelete }) {
    return (
        <div className="fade-up bg-white p-6 rounded-xl shadow-md border border-gray-200 transition hover:shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{note.title}</h3>
            <p className="text-gray-600 mb-4 whitespace-pre-wrap">{note.content}</p>
            <div className="text-sm text-gray-500 mb-4">
                Dibuat: {new Date(note.createdAt).toLocaleDateString()}
            </div>
            <div className="flex gap-2">
                <button onClick={onEdit} className="bg-blue-500 text-white px-4 py-2 rounded">
                    Edit
                </button>
                <button onClick={onDelete} className="bg-red-500 text-white px-4 py-2 rounded">
                    Hapus
                </button>
            </div>
        </div>
    );
}