// import { InputHTMLAttributes } from "react"
// import styles from "./MyCheckbox.module.css"


// interface Props extends InputHTMLAttributes<HTMLInputElement> {
//     children: string;
// }


// const MyCheckbox = function ({children, ...props}: Props) {
//     return (
//         <div className={styles.myCheckbox}>
//             <input type="checkbox" {...props}/>
//             <span className={styles.checkmark}></span>
//             {children}
//         </div>
//     )
// }

import { Todo } from "@/app/src/types/todo";
interface Props {
  todo: Todo;
  set: (todoId: Todo["id"]) => void;
}

const MyCheckbox = ({todo, set}: Props) => {

  return (
    <div
      className="flex items-center gap-2 cursor-pointer select-none"
      onClick={() => set(todo.id)}
    >
      {/* Кастомный чекбокс */}
      <div
        className={`
          w-5 h-5 rounded border-2 border-[#4CAF50] flex items-center justify-center transition-colors
          ${todo.completed ? "bg-[#4CAF50]" : ""}
        `}
      >
        {/* {todo.completed && (
          <div className="w-2 h-2 bg-[#f9f9f9] rotate-45 transform origin-center"></div>
        )} */}
        {todo.completed && (
          <span className="text-[#f9f9f9] font-bold text-sm">✓</span>
        )}
      </div>

      {/* Текст */}
      <span className={`${todo.completed ? "line-through" : ""} text-base`}>
        {todo.title}
      </span>
    </div>
  );
};

export default MyCheckbox;
