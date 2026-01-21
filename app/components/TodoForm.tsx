import { useState, MouseEvent } from "react";

import { Todo } from "../src/types/todo";
import MyButton from "./MyButton";
import MyInput from "./MyInput";

interface Props {
    create: (newTodo: Todo) => void;
}

const TodoForm = function ({create}: Props) {
    const [todo, setTodo] = useState({title: "", completed: false});

    const addNewTodo = (e: MouseEvent<HTMLButtonElement>) => {
            e.preventDefault()
            const newTodo: Todo = {
                ...todo, id: Date.now()
            }
    
            create(newTodo);
            setTodo({title: "", completed: false})
    
        }

    return (
        <form>
            <MyInput
                value={todo.title}
                onChange={e => setTodo({...todo, title: e.target.value})} 
                type="text" 
                placeholder="Например, название поста"
            />
            <MyButton onClick={addNewTodo}>Добавить</MyButton>
        </form>
    )
}

export default TodoForm;