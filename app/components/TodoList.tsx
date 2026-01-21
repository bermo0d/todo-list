'use client' 

import { useState, useMemo } from "react";

import { Todo } from "../src/types/todo";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";
import MySelect from "./UI/select/MySelect";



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

    const [selectedFilter, setSelectedFilter] = useState("all")

    const filteredTodos = useMemo(() => {
        if (selectedFilter == "active") {
            return todos.filter(t => !t.completed)
        } 
        if (selectedFilter == "completed") {
            return todos.filter(t => t.completed)
        } 
        return todos
    }, [selectedFilter, todos])

    const filterTodos = (filter: string) => {
        setSelectedFilter(filter);
    }

    return (
        <div>
            <TodoForm create={createTodo}/>
            <h1 className="text-3xl font-bold">Список Дел</h1>

            <MySelect options={[
                {value: "all", name: "Все"},
                {value: "active", name: "Активные"},
                {value: "completed", name: "Завершенные"}]}
                value={selectedFilter}
                onChange={filterTodos}/>

            {filteredTodos.map(t => <TodoItem remove={removeTodo} todo={t} set={setTodoStatus} key={t.id} />)}
        </div>
    )
}

export default TodoList;