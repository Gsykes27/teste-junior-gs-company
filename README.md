# GS Company - CRM de Atendimento WhatsApp

> Documentação do desafio [aqui](./README-CHALLENGE.md)

Projeto desenvolvido como parte do desafio técnico para vaga de desenvolvedor na GS Company. A aplicação simula um CRM de atendimento para WhatsApp com funcionalidades de chat, gestão de campanhas e dashboard.

## Funcionalidades Implementadas

### Página de Chat (`/chat`)

- Listagem de contatos com avatar, nome e última mensagem
- Filtro de busca por nome
- Área de chat com histórico de mensagens
- Diferenciação visual entre mensagens enviadas e recebidas
- Envio de mensagens com Optimistic UI
- Templates de mensagem para respostas rápidas
- Notas internas por contato
- Sistema de etiquetas/tags para categorização

### Página de Campanhas (`/campaigns`)

- Listagem de campanhas de disparo em massa
- Visualização por status (rascunho, agendada, em execução, concluída)
- Criação de novas campanhas via modal
- Estatísticas de cada campanha (enviadas, entregues, lidas, falhas)
- Barra de progresso para campanhas em execução

### Página de Dashboard (`/dashboard`)

- Métricas de atendimento (chats ativos, em espera, tempo médio de resposta)
- Contagem de mensagens enviadas e recebidas no dia
- Listagem da equipe com status online/offline
- Gerenciamento de filas de atendimento
- Configurações do sistema (horário de funcionamento, resposta automática)

### Prints das Páginas

<details>
<summary>Chat</summary>

![Print-Chat](./prints/print-chat.png)

</details>

<details>
<summary>Campanhas</summary>

![Print-Campanhas](./prints/print-campaigns.png)

</details>

<details>
<summary>Dashboard</summary>

![Print-Dashboard](./prints/print-dashboard.png)

</details>

## Conceitos e Padrões Aplicados

### API Client

Criação de um cliente HTTP centralizado seguindo o padrão Singleton. Todas as requisições passam por uma única classe que implementa uma interface definida (contrato), facilitando a manutenção e possíveis trocas de implementação no futuro.

```
src/services/
├── interfaces/
│   └── api-client-service.ts  # Contrato da API
└── internal/
    └── api-client.ts          # Implementação Singleton
```

### Custom Hooks

Separação da lógica de negócio da interface através de hooks customizados. Cada hook encapsula o estado e as operações relacionadas a uma entidade, mantendo os componentes de UI mais limpos e focados na apresentação.

```
src/hooks/
├── useCampaigns.ts
├── useTemplates.ts
├── useNotes.ts
└── ...
```

### Centralização de Providers

Todos os providers da aplicação (Context API) são centralizados em um único componente, evitando a necessidade de declarar `"use client"` no layout principal e facilitando a adição de novos contexts.

```
src/providers/
└── providers.tsx  # Agrupa todos os providers
```

## Como Executar

```bash
# Instalar dependências
npm install ou pnpm install

# Rodar em desenvolvimento
npm run dev ou pnpm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Possíveis Melhorias Que Poderiam Ser Adicionadas

- **Validação de formulários**: Implementar React Hook Form com Zod para validação robusta
- **Biblioteca de componentes**: Utilizar shadcn/ui ou similar para acelerar o desenvolvimento
- **Design System**: Definir um sistema de design mais estruturado para padronização dos componentes
- **Testes**: Adicionar testes unitários e de integração
- **Internacionalização**: Suporte a múltiplos idiomas
- **Acessibilidade**: Melhorar a navegação por teclado e suporte a leitores de tela
