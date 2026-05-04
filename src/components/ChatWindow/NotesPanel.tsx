import { Note } from '@/types';

interface NotesPanelProps {
  notes: Note[];
  loading: boolean;
  noteInput: string;
  saving: boolean;
  onInput: (v: string) => void;
  onSave: () => void;
}

export function NotesPanel({ notes, loading, noteInput, saving, onInput, onSave }: NotesPanelProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 p-3 space-y-2 overflow-y-auto">
        {loading ? (
          <p className="text-xs text-gray-400 text-center mt-4">Carregando...</p>
        ) : notes.length === 0 ? (
          <p className="text-xs text-gray-400 text-center mt-4">Nenhuma nota ainda.</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-gray-700">{note.content}</p>
              <p className="text-[10px] text-gray-400 mt-1">
                {new Date(note.timestamp).toLocaleString('pt-BR')}
              </p>
            </div>
          ))
        )}
      </div>
      <div className="p-3 border-t border-gray-100">
        <textarea
          value={noteInput}
          onChange={(e) => onInput(e.target.value)}
          placeholder="Nova nota..."
          rows={3}
          className="w-full text-sm border border-gray-200 rounded-lg p-2 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-400"
        />
        <button
          onClick={onSave}
          disabled={!noteInput.trim() || saving}
          className="mt-2 w-full bg-yellow-400 hover:bg-yellow-500 text-white text-sm font-medium py-1.5 rounded-lg transition-colors disabled:opacity-50"
        >
          {saving ? 'Salvando...' : 'Salvar Nota'}
        </button>
      </div>
    </div>
  );
}
