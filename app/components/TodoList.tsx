'use client' 

import { useState } from "react";
import TodoItem from "./TodoItem";
import { Todo } from "../src/types/todo";


const TodoList = function (props) {
    const [todos, setTodos] = useState<Todo[]>(props.todos);

    return (
        <div>
            {todos.map(todo => <TodoItem todo={todo} key={todo.id} />)}
        </div>
    )
}

export default TodoList;