import { useRef, useTransition } from 'react';

export function NoteForm({ initialNote, onSubmit, onCancel }) {
    const [isPending, startTransition] = useTransition();
    const titleRef = useRef(null);
    const contentRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const title = titleRef.current?.value.trim();
        const content = contentRef.current?.value.trim();

        if (!title || !content) return;

        startTransition(() => {
            onSubmit({
                title,
                content,
                createdAt: initialNote?.createdAt || new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            });
        });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
                {initialNote ? 'Edit Catatan' : 'Tambah Catatan Baru'}
            </h2>

            <input
                ref={titleRef}
                type="text"
                placeholder="Judul catatan..."
                defaultValue={initialNote?.title || ''}
                className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
            />

            <textarea
                ref={contentRef}
                placeholder="Isi catatan..."
                defaultValue={initialNote?.content || ''}
                rows={6}
                className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                required
            />

            <div className="flex gap-3">
                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-green-500 text-white px-6 py-2 rounded font-medium"
                >
                    {isPending ? 'Menyimpan...' : 'Simpan'}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="bg-gray-400 text-white px-6 py-2 rounded font-medium"
                >
                    Batal
                </button>
            </div>
        </form>
    );
}