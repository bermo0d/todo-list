'use client' 

import { useState } from "react";
import TodoItem from "./TodoItem";
import { Todo } from "../src/types/todo";

import TodoForm from "./TodoForm";


interface Props {
    initialTodos: Todo[];
}


const TodoList = function ({initialTodos}: Props) {
    const [todos, setTodos] = useState(initialTodos);

    const createTodo = (newTodo: Todo) => {
        setTodos([...todos, newTodo])
    }

    return (
        <div>
            <TodoForm create={createTodo}/>

            <h1 className="text-3xl font-bold">Список Дел</h1>
            {todos.map(t => <TodoItem todo={t} key={t.id} />)}
        </div>
    )
}

export default TodoList;