import React from 'react';
import Navigation from '../../../components/Navigation';
import styles from '../Todo/todo.module.scss';
let uniqId = 0;
export default function Todo() {
  const [inputValue, setInputValue] = React.useState('');
  const [todos, setTodos] = React.useState([]);
  const handleInputChange = (e) => {
    setInputValue(e.target.value); // Lấy giá trị từ input
  };
  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn trang reload khi submit form
    if (inputValue.trim()) {
      setTodos([
        ...todos,
        { id: ++uniqId, text: inputValue, completed: false },
      ]);
      setInputValue(''); // Reset input sau khi thêm
    }
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };
  const checkedTodo = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };
  const completed = todos.filter((t) => t.completed).length;
  const remaining = todos.length - completed;
  return (
    <div>
      <Navigation />
      <div className={styles.wrapper}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Nhập task mới..."
          />
          <button type="submit">Thêm</button>
        </form>

        {todos.length === 0 ? (
          <i>Chưa có task nào. Hãy thêm task đầu tiên</i>
        ) : (
          <ul className={styles.list}>
            {todos.map((task) => (
              <li
                key={task.id}
                className={`${task.completed ? styles.done : ''}`}
              >
                <input
                  type="checkbox"
                  onChange={() => checkedTodo(task.id)}
                  checked={task.completed}
                />
                <span>{task.text}</span>
                <button onClick={() => deleteTodo(task.id)}>Xóa</button>
              </li>
            ))}
          </ul>
        )}

        <p>
          Tổng: {todos.length} tasks, Hoàn thành {completed} tasks, Còn lại{' '}
          {remaining} tasks
        </p>
      </div>
    </div>
  );
}
