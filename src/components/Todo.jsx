import { useSelector } from "react-redux";
import { deleteTodo } from "../features/todoslice";
import { useDispatch } from "react-redux";
import { markAsDone } from "../features/todoslice";
export default function Todo() {
  const Todos = useSelector((state) => state.Todos);
  const dispatch = useDispatch();
  const handleClick = (id) => {
    dispatch(deleteTodo(id));
  };
  const handleDone = (id) => {
    dispatch(markAsDone(id));
  };
  return (
    <>
      <h2 className="heading"> Todo List</h2>
      <ul className="list">
        {Todos.map((todo) => (
          <li key={todo.id} className="listitem">
            <p
              style={{
                textDecoration: todo.isDone ? "line-through" : "none",
              }}
              className="para"
            >
              {todo.task}
            </p>
            <button onClick={() => handleClick(todo.id)} className="Btn">
              Delete
            </button>
            <button onClick={() => handleDone(todo.id)} className="Btn">
              Mark as done
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
