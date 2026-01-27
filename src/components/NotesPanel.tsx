import { Note } from '@/types';

interface NotesPanelProps {
  notes: Note[];
  newNote: string;
  onNoteChange: (value: string) => void;
  onAddNote: () => void;
}

export function NotesPanel({ notes, newNote, onNoteChange, onAddNote }: NotesPanelProps) {
  return (
    <div className="w-72 bg-white border-l border-gray-200 shadow-xl z-10 flex flex-col animate-in slide-in-from-right">
      <div className="p-4 border-b bg-gray-50">
        <h4 className="font-bold text-gray-700 text-sm">Notas Privadas</h4>
      </div>
      <div className="p-4 border-b">
        <textarea 
          value={newNote} 
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder="Lembrete privado..." 
          className="w-full text-sm border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500" 
          rows={3} 
        />
        <button 
          onClick={onAddNote} 
          disabled={!newNote.trim()}
          className="w-full mt-2 bg-blue-600 text-white text-xs font-bold py-2 rounded-lg disabled:bg-gray-300"
        >
          Adicionar Nota
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
        {notes.length === 0 ? (
          <p className="text-center text-xs text-gray-400 mt-10">Nenhuma nota registrada.</p>
        ) : (
          notes.map(note => (
            <div key={note.id} className="bg-yellow-50 p-2 rounded border border-yellow-100 shadow-sm">
              <p className="text-xs text-gray-800">{note.content}</p>
              <span className="text-[9px] text-gray-400 block mt-1">
                {new Date(note.timestamp).toLocaleDateString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}