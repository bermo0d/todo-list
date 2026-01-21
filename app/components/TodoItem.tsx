import React from "react"
import { Todo } from "../src/types/todo";

interface Props {
    todo: Todo;
}
const TodoItem = function ({todo}: Props) {
    return (
        <div>
            <div>{todo.title}</div>
        </div>
    )
}

export default TodoItem;