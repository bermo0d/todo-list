'use client' 

import { useState, useEffect } from "react";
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

    const removeTodo = (todoId: Todo["id"]) => {
        setTodos(todos.filter(t => t.id !== todoId))
    }

    const setTodoStatus = (todoId: Todo['id']) => {
        setTodos(prev =>
            prev.map(t => t.id === todoId ? { ...t, completed: !t.completed } : t)
        );
    }

    return (
        <div>
            <TodoForm create={createTodo}/>

            <h1 className="text-3xl font-bold">Список Дел</h1>
            {todos.map(t => <TodoItem remove={removeTodo} todo={t} set={setTodoStatus} key={t.id} />)}
        </div>
    )
}

export default TodoList;