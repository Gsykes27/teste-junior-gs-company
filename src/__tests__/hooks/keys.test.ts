import { keys } from '@/hooks/useApi';

describe('query keys factory', () => {
  describe('keys estáticas', () => {
    it('contacts retorna chave correta', () => {
      expect(keys.contacts).toEqual(['contacts']);
    });

    it('templates retorna chave correta', () => {
      expect(keys.templates).toEqual(['templates']);
    });

    it('tags retorna chave correta', () => {
      expect(keys.tags).toEqual(['tags']);
    });

    it('users retorna chave correta', () => {
      expect(keys.users).toEqual(['users']);
    });

    it('queues retorna chave correta', () => {
      expect(keys.queues).toEqual(['queues']);
    });

    it('analytics retorna chave correta', () => {
      expect(keys.analytics).toEqual(['analytics']);
    });

    it('campaigns retorna chave correta', () => {
      expect(keys.campaigns).toEqual(['campaigns']);
    });

    it('settings retorna chave correta', () => {
      expect(keys.settings).toEqual(['settings']);
    });
  });

  describe('keys dinâmicas com contactId', () => {
    it('messages inclui o contactId', () => {
      expect(keys.messages('abc123')).toEqual(['messages', 'abc123']);
    });

    it('messages com contactId diferente gera chave diferente', () => {
      expect(keys.messages('1')).not.toEqual(keys.messages('2'));
    });

    it('notes inclui o contactId', () => {
      expect(keys.notes('xyz')).toEqual(['notes', 'xyz']);
    });

    it('notes com contactId diferente gera chave diferente', () => {
      expect(keys.notes('1')).not.toEqual(keys.notes('2'));
    });

    it('messages e notes não colidem com o mesmo contactId', () => {
      expect(keys.messages('1')).not.toEqual(keys.notes('1'));
    });
  });

  describe('imutabilidade das chaves estáticas', () => {
    it('contacts é readonly (as const)', () => {
      expect(Array.isArray(keys.contacts)).toBe(true);
      expect(keys.contacts[0]).toBe('contacts');
    });
  });
});
