import { Contact, Note, Tag, Queue } from '@/types';
import { NotesPanel } from './NotesPanel';
import { TagsPanel } from './TagsPanel';
import { QueuesPanel } from './QueuesPanel';

export type Panel = 'none' | 'templates' | 'notes' | 'tags' | 'queues';

const PANEL_TITLES: Record<string, string> = {
  notes: '📝 Notas Internas',
  tags: '🏷️ Etiquetas',
  queues: '🔀 Transferir Fila',
};

interface RightPanelProps {
  panel: Panel;
  contact: Contact;
  notes: Note[];
  loadingNotes: boolean;
  noteInput: string;
  savingNote: boolean;
  onNoteInput: (v: string) => void;
  onSaveNote: () => void;
  tags: Tag[];
  queues: Queue[];
  onApplyTags: (tagNames: string[]) => void;
  onClose: () => void;
}

export function RightPanel({
  panel,
  contact,
  notes,
  loadingNotes,
  noteInput,
  savingNote,
  onNoteInput,
  onSaveNote,
  tags,
  queues,
  onApplyTags,
  onClose,
}: RightPanelProps) {
  return (
    <div className="w-72 h-full border-l border-gray-200 bg-white flex flex-col shrink-0">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <h4 className="font-semibold text-gray-800 text-sm">{PANEL_TITLES[panel]}</h4>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-sm">✕</button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {panel === 'notes' && (
          <NotesPanel
            notes={notes}
            loading={loadingNotes}
            noteInput={noteInput}
            saving={savingNote}
            onInput={onNoteInput}
            onSave={onSaveNote}
          />
        )}
        {panel === 'tags' && (
          <TagsPanel tags={tags} contact={contact} onApply={onApplyTags} />
        )}
        {panel === 'queues' && <QueuesPanel queues={queues} />}
      </div>
    </div>
  );
}
