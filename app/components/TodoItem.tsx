import { Todo } from "../src/types/todo";
import MyButton from "./UI/button/MyButton";
import MyCheckbox from "./UI/checkbox/MyCheckbox"

interface Props {
    todo: Todo;
    remove: (todo: Todo["id"]) => void;
    set: (todoId: Todo["id"]) => void;
}
const TodoItem = function ({todo, remove, set}: Props) {
    return (
        <div className="todo">
            <div className="todo__content">
                <MyCheckbox todo={todo} set={set}/>   
            </div>
            <div className="todo__btns">
                <MyButton onClick={() => remove(todo.id)}>Удалить</MyButton>
            </div>
        </div>
    )
}

export default TodoItem;    