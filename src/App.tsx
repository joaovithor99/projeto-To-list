// src/App.tsx
import { useState, useEffect } from 'react';
import { Task } from './types';
import './App.css';

function App() {
  // Estado para armazenar a lista de tarefas
  const [tasks, setTasks] = useState<Task[]>([]);
  // Estado para controlar o valor do input
  const [newTaskText, setNewTaskText] = useState('');

  // useEffect para logar no console quando a lista de tarefas mudar
  useEffect(() => {
    console.log("A lista de tarefas foi atualizada:", tasks);
  }, [tasks]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault(); // Evita o recarregamento da página
    if (newTaskText.trim() === '') return; // Não adiciona tarefas vazias

    const newTask: Task = {
      id: Date.now(), // ID único baseado no timestamp
      text: newTaskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText(''); // Limpa o campo de input
  };

  const toggleTaskCompletion = (taskId: number) => {
    setTasks(
      tasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="app-container">
      <h1>Lista de Tarefas</h1>

      {/* Componente: Formulário para adicionar tarefa */}
      <form onSubmit={handleAddTask} className="todo-form">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          placeholder="O que precisa ser feito?"
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Componente: Lista de tarefas */}
      <ul className="todo-list">
        {tasks.map((task) => (
          // Componente: Item da Tarefa
          <li
            key={task.id}
            className={`todo-item ${task.completed ? 'completed' : ''}`}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTaskCompletion(task.id)}
            />
            <span>{task.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;