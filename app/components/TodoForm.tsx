import { useState, MouseEvent } from "react";

import { Todo } from "../src/types/todo";
import MyButton from "./UI/button/MyButton";
import MyInput from "./UI/input/MyInput";

interface Props {
    create: (newTodo: Todo) => void;
}

const TodoForm = function ({create}: Props) {
    const [todo, setTodo] = useState({title: "", completed: false});

    const addNewTodo = (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        if (todo.title.trim()) {
            const newTodo: Todo = {
                ...todo, id: Date.now()
            }

            create(newTodo);
            setTodo({title: "", completed: false})
        }
    }

    return (
        <div>
            <form>
                <MyInput
                    value={todo.title}
                    onChange={e => setTodo({...todo, title: e.target.value})} 
                    type="text" 
                    placeholder="Например, новая задача"
                />
                <MyButton onClick={addNewTodo}>Добавить</MyButton>
            </form>
        </div>
    )
}

export default TodoForm;