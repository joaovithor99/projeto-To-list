# Projeto To-Do List com React e TypeScript

Este é um projeto de uma aplicação de Lista de Tarefas ("To-Do List") desenvolvido como parte de uma atividade de aprendizado. A aplicação permite adicionar, visualizar e marcar tarefas como concluídas.

## Sobre o Projeto

O objetivo principal do projeto é praticar conceitos fundamentais do ecossistema React, incluindo a configuração de um projeto moderno com Vite, o uso de TypeScript para adicionar tipagem estática, o gerenciamento de estado com Hooks (`useState`) e a observação de efeitos colaterais (`useEffect`).

### Funcionalidades
- **Adicionar Tarefas:** Um campo de input permite que o usuário digite uma nova tarefa e a adicione à lista.
- **Listar Tarefas:** As tarefas adicionadas são exibidas em uma lista.
- **Marcar como Concluída:** Cada tarefa possui uma caixa de seleção (checkbox) que, ao ser clicada, aplica um estilo visual (texto riscado) para indicar que a tarefa foi concluída. É possível marcar e desmarcar a tarefa.

## Tecnologias Utilizadas

- **React:** Biblioteca para a construção da interface de usuário.
- **TypeScript:** Superset do JavaScript que adiciona tipagem estática ao código, aumentando a robustez e a manutenibilidade.
- **Vite:** Ferramenta de build moderna que oferece um ambiente de desenvolvimento extremamente rápido.
- **CSS:** Para estilização básica e responsiva da aplicação.

## Estrutura de Componentes

Embora o código final tenha sido mantido no componente `App.tsx` para simplificar a entrega, a arquitetura foi pensada de forma modular. A estrutura ideal seria:

- **`App` (Componente Principal):** Responsável por gerenciar o estado principal da aplicação (a lista de tarefas) e orquestrar a comunicação entre os outros componentes.
- **`TodoForm` (Componente de Formulário):** Conteria o campo de `input` e o botão "Adicionar". Ele receberia uma função `addTask` via props do componente `App` para notificar quando uma nova tarefa deve ser criada.
- **`TodoList` (Componente de Lista):** Responsável por receber o array de tarefas via `props` e renderizar um componente `TodoItem` para cada tarefa na lista.
- **`TodoItem` (Componente de Item):** Representaria uma única tarefa na lista. Ele exibiria o texto da tarefa e um `checkbox`, e receberia funções via `props` para lidar com a marcação de conclusão e a exclusão da tarefa.

## Gerenciamento de Estado (`useState`)

O estado da aplicação é gerenciado principalmente pelo Hook `useState` no componente `App.tsx`.

1.  **Estado da Lista de Tarefas:** Um estado é usado para armazenar o array de objetos que representam as tarefas.

    ```typescript
    const [tasks, setTasks] = useState<Task[]>([]);
    ```

2.  **Estado do Input:** Outro estado controla o valor atual do campo de texto para adicionar uma nova tarefa.

    ```typescript
    const [newTaskText, setNewTaskText] = useState('');
    ```

## Tipagem com TypeScript

Para garantir a segurança dos tipos e a clareza do código, o TypeScript foi utilizado. Uma interface `Task` foi definida para descrever a estrutura de um objeto de tarefa.

```typescript
// src/types.ts
export interface Task {
  id: number;
  text: string;
  completed: boolean;
}
```
Essa interface é então usada no `useState` para tipar o nosso estado de tarefas, garantindo que cada item no array `tasks` siga essa estrutura.

## Efeitos Colaterais (`useEffect`)

O Hook `useEffect` foi utilizado para um propósito de demonstração: observar e reportar mudanças no estado da lista de tarefas. Toda vez que o array `tasks` é modificado (uma tarefa é adicionada ou seu status de conclusão é alterado), uma mensagem é exibida no console do navegador.

```typescript
useEffect(() => {
  console.log("A lista de tarefas foi atualizada:", tasks);
}, [tasks]); // O array de dependências faz o efeito rodar apenas quando 'tasks' muda.
```

Isto demonstra como `useEffect` pode ser usado para reagir a mudanças de estado e executar lógica adicional, como chamadas de API, logs ou atualizações no `localStorage`.