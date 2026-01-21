import React from "react"


const TodoItem = function (props) {
    return (
        <div>
            <h1>{props.todo.title}</h1>
        </div>
    )
}

export default TodoItem;