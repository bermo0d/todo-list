import TodoList from "./components/TodoList";
import { Todo } from "./src/types/todo";

export default  async function Home() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_start=0&_limit=5");
  const todos: Todo[] = await res.json();

  return (
    <div className="App">
        <TodoList initialTodos={todos} />
    </div>
  );
}
