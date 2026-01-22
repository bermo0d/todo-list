import { Todo } from "@/app/src/types/todo";

interface Props {
  todo: Todo;
  set: (todoId: Todo) => void;
}

const MyCheckbox = ({todo, set}: Props) => {

  return (
    <div
      className="flex items-center gap-2 cursor-pointer select-none"
      onClick={() => set(todo)}
    >
      <div
        className={`
          w-5 h-5 rounded border-2 border-[#4CAF50] flex items-center justify-center transition-colors
          ${todo.completed ? "bg-[#4CAF50]" : ""}
        `}
      >

        {todo.completed && (
          <span className="text-[#f9f9f9] font-bold text-sm">✓</span>
        )}
      </div>

      <span className={`${todo.completed ? "line-through" : ""} text-base`}>
        {todo.title}
      </span>
    </div>
  );
};

export default MyCheckbox;
