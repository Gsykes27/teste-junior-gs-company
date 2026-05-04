import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import {
  Contact,
  Message,
  MessageTemplate,
  Note,
  Tag,
  User,
  Queue,
  DashboardStats,
  Campaign,
  Settings,
} from '@/types';



const get = async <T>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return res.json();
};

const post = async <T>(url: string, body: unknown): Promise<T> => {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Failed to POST ${url}`);
  return res.json();
};

const patch = async <T>(url: string, body: unknown): Promise<T> => {
  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Failed to PATCH ${url}`);
  return res.json();
};



export const keys = {
  contacts: ['contacts'] as const,
  messages: (contactId: string) => ['messages', contactId] as const,
  templates: ['templates'] as const,
  notes: (contactId: string) => ['notes', contactId] as const,
  tags: ['tags'] as const,
  users: ['users'] as const,
  queues: ['queues'] as const,
  analytics: ['analytics'] as const,
  campaigns: ['campaigns'] as const,
  settings: ['settings'] as const,
};



export function useContacts() {
  return useQuery<Contact[]>({
    queryKey: keys.contacts,
    queryFn: () => get('/api/contacts'),
  });
}

export function useMessages(contactId: string | null) {
  return useQuery<Message[]>({
    queryKey: keys.messages(contactId ?? ''),
    queryFn: () => get(`/api/messages?contactId=${contactId}`),
    enabled: !!contactId,
   
    refetchOnWindowFocus: false,
  });
}

export function useSendMessage() {
  const qc = useQueryClient();

  return useMutation<
    Message,
    Error,
    { contactId: string; content: string },
    { previousMessages: Message[] | undefined; tempId: string }
  >({
    mutationFn: (body) => post('/api/messages', body),

   
    onMutate: async ({ contactId, content }) => {
      
      await qc.cancelQueries({ queryKey: keys.messages(contactId) });

      const previousMessages = qc.getQueryData<Message[]>(keys.messages(contactId));
      const tempId = `temp-${Date.now()}`;

      const optimistic: Message = {
        id: tempId,
        contactId,
        content,
        direction: 'outbound',
        status: 'sent',
        timestamp: new Date().toISOString(),
      };

      qc.setQueryData<Message[]>(keys.messages(contactId), (old) => [
        ...(old ?? []),
        optimistic,
      ]);

      return { previousMessages, tempId };
    },

    
    onError: (_err, { contactId }, ctx) => {
      if (ctx?.previousMessages !== undefined) {
        qc.setQueryData(keys.messages(contactId), ctx.previousMessages);
      }
    },

    
    onSuccess: (newMsg, { contactId }, ctx) => {
      qc.setQueryData<Message[]>(keys.messages(contactId), (old) =>
        (old ?? []).map((m) => (m.id === ctx.tempId ? newMsg : m))
      );

      
      qc.setQueryData<Contact[]>(keys.contacts, (old) =>
        (old ?? []).map((c) =>
          c.id === contactId
            ? { ...c, lastMessage: { content: newMsg.content, timestamp: newMsg.timestamp } }
            : c
        )
      );

      
      qc.invalidateQueries({ queryKey: keys.messages(contactId) });
    },
  });
}

export function useTemplates() {
  return useQuery<MessageTemplate[]>({
    queryKey: keys.templates,
    queryFn: () => get('/api/templates'),
    staleTime: Infinity,
  });
}

export function useNotes(contactId: string | null) {
  return useQuery<Note[]>({
    queryKey: keys.notes(contactId ?? ''),
    queryFn: () => get(`/api/notes?contactId=${contactId}`),
    enabled: !!contactId,
  });
}

export function useAddNote() {
  const qc = useQueryClient();
  return useMutation<Note, Error, { contactId: string; content: string }>({
    mutationFn: (body) => post('/api/notes', body),
    onSuccess: (newNote, { contactId }) => {
      qc.setQueryData<Note[]>(keys.notes(contactId), (old) => [
        ...(old ?? []),
        newNote,
      ]);
    },
  });
}

export function useTags() {
  return useQuery<Tag[]>({
    queryKey: keys.tags,
    queryFn: () => get('/api/tags'),
    staleTime: Infinity,
  });
}

export function useUsers() {
  return useQuery<User[]>({
    queryKey: keys.users,
    queryFn: () => get('/api/users'),
    refetchInterval: 1000 * 15,
  });
}

export function useQueues() {
  return useQuery<Queue[]>({
    queryKey: keys.queues,
    queryFn: () => get('/api/queues'),
    staleTime: Infinity,
  });
}

export function useAnalytics() {
  return useQuery<DashboardStats>({
    queryKey: keys.analytics,
    queryFn: () => get('/api/analytics'),
    refetchInterval: 1000 * 60,
  });
}

export function useCampaigns() {
  return useQuery<Campaign[]>({
    queryKey: keys.campaigns,
    queryFn: () => get('/api/campaigns'),
  });
}

export function useSettings() {
  return useQuery<Settings>({
    queryKey: keys.settings,
    queryFn: () => get('/api/settings'),
  });
}

export function useUpdateSettings() {
  const qc = useQueryClient();
  return useMutation<Settings, Error, Partial<Settings>>({
    mutationFn: (body) => patch('/api/settings', body),
    onSuccess: (updated) => {
      qc.setQueryData(keys.settings, updated);
    },
  });
}

export function useAssignContactTags() {
  const qc = useQueryClient();
  return useMutation<Contact, Error, { contactId: string; tags: string[] }>({
    mutationFn: (body) => patch('/api/contacts', body),
    onSuccess: (updated) => {
      qc.setQueryData<Contact[]>(keys.contacts, (old) =>
        (old ?? []).map((c) => (c.id === updated.id ? updated : c))
      );
    },
  });
}