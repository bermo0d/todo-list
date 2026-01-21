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
        setTodos(prev => {
            let delta = 0;

            const newTodos = prev.map(t => {
            if (t.id !== todoId) return t;

            const newCompleted = !t.completed;
            delta = newCompleted ? -1 : 1;
            return { ...t, completed: newCompleted };
            });

            setactiveTodosCount(activeTodosCount + delta);

            return newTodos;
        });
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

    const [activeTodosCount, setactiveTodosCount] = useState(filteredTodos.filter(t => !t.completed).length)

    return (
        <div>
            <TodoForm create={createTodo}/>
            <h1 className="text-3xl font-bold">Список Дел</h1>
            <div className="filter-container">
                <span className="text-xl font-bold">Активно дел - {activeTodosCount}</span>
                <MySelect options={[
                    {value: "all", name: "Все"},
                    {value: "active", name: "Активные"},
                    {value: "completed", name: "Завершенные"}]}
                    value={selectedFilter}
                    onChange={filterTodos}/>
            </div>

            {filteredTodos.map(t => <TodoItem remove={removeTodo} todo={t} set={setTodoStatus} key={t.id} />)}
        </div>
    )
}

export default TodoList;