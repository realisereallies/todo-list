import { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import type { Todo, FilterType, PeriodType } from './types';

function migrateTodos(raw: unknown): Todo[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((todo) => ({
    id: todo.id,
    text: todo.text,
    completed: todo.completed,
    period: todo.period ?? 'week',
  }));
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? migrateTodos(JSON.parse(saved)) : [];
  });
  const [period, setPeriod] = useState<PeriodType>('week');
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      period,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: number, text: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
  };

  const getFilteredTodos = () => {
    const periodTodos = todos.filter((todo) => todo.period === period);

    if (filter === 'active') {
      return periodTodos.filter((todo) => !todo.completed);
    }
    if (filter === 'completed') {
      return periodTodos.filter((todo) => todo.completed);
    }
    return periodTodos;
  };

  const activeTodosCount = todos.filter(
    (todo) => todo.period === period && !todo.completed
  ).length;

  return (
    <div className="app">
      <h1>Список задач</h1>
      <TodoForm onAdd={addTodo} />

      <div className="period-filters">
        <button
          onClick={() => setPeriod('year')}
          className={period === 'year' ? 'active' : ''}
        >
          На год
        </button>
        <button
          onClick={() => setPeriod('month')}
          className={period === 'month' ? 'active' : ''}
        >
          На месяц
        </button>
        <button
          onClick={() => setPeriod('week')}
          className={period === 'week' ? 'active' : ''}
        >
          На неделю
        </button>
      </div>

      <div className="filters">
        <button
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          Все
        </button>
        <button
          onClick={() => setFilter('active')}
          className={filter === 'active' ? 'active' : ''}
        >
          Активные
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={filter === 'completed' ? 'active' : ''}
        >
          Выполненные
        </button>
      </div>

      <TodoList
        todos={getFilteredTodos()}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />

      {todos.some((todo) => todo.period === period) && (
        <p className="counter">Осталось задач: {activeTodosCount}</p>
      )}
    </div>
  );
}

export default App;
