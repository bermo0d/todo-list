'use client' 

import { useState, useMemo } from "react";

import { Todo } from "../src/types/todo";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";
import MySelect from "./UI/select/MySelect";

import { useSyncedLocalStorage } from "./SyncLocalStorage";

interface Props {
    initialTodos: Todo[];
}


const TodoList = function ({initialTodos}: Props) {
    const [todos, setTodos] = useSyncedLocalStorage('todos', initialTodos);

    const [activeTodosCount, setactiveTodosCount] = useState(todos.filter(t => !t.completed).length)

    const createTodo = (newTodo: Todo) => {
        setTodos([...todos, newTodo])
        setactiveTodosCount(activeTodosCount + 1)
    }

    const removeTodo = (todo: Todo) => {
        setTodos(todos.filter(t => t.id !== todo.id))
        if (!todo.completed) {
            setactiveTodosCount(activeTodosCount - 1)
        }
    }

    const setTodoStatus = (todo: Todo) => {
        if (todo.completed) {
            setactiveTodosCount(activeTodosCount + 1)
        } else {
            setactiveTodosCount(activeTodosCount - 1)
        }
        setTodos(prev => 
            prev.map(t => t.id === todo.id ? { ...t, completed: !t.completed } : t) )

    };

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
            <h1 className="text-xl font-bold">Активно дел - {activeTodosCount}</h1>
                
            <div className="form-and-filter-container">
                <TodoForm create={createTodo}/>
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