import { Todo } from "../src/types/todo";
import MyButton from "./MyButton";

interface Props {
    todo: Todo;
    remove: (todo: Todo) => void;
}
const TodoItem = function ({todo, remove}: Props) {
    return (
        <div className="todo">
            <div className="todo__content">
                {todo.title}
            </div>
            <div className="todo__btns">
                <MyButton onClick={() => remove(todo)}>Удалить</MyButton>
            </div>
        </div>
    )
}

export default TodoItem;