import { Todo } from "../src/types/todo";
import MyButton from "./MyButton";

interface Props {
    todo: Todo;
}
const TodoItem = function ({todo}: Props) {
    return (
        <div className="todo">
            <div className="todo__content">
                {todo.title}
            </div>
            <div className="todo__btns">
                <MyButton>Удалить</MyButton>
            </div>
        </div>
    )
}

export default TodoItem;