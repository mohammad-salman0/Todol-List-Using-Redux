import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todoslice";
export default function AddForm() {
  let [task, setTask] = useState("");
  let dispatch = useDispatch();
  const handleChange = (event) => {
    setTask(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(addTodo(task));
    setTask("");
  };
  return (
    <form onSubmit={handleSubmit} className="frm">
      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Enter new Task"
        className="inp"
      ></input>
      <button className="Btn"> Add</button>
    </form>
  );
}
