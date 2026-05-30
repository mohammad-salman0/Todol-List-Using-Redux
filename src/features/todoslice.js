import { createSlice, nanoid } from "@reduxjs/toolkit";
const initialState = {
  Todos: [{ id: nanoid(), task: "wake-up", isDone: false }],
};
export const todoSlice = createSlice({
  name: "todoSlice",
  initialState,
  reducers: {
    //OBJECT OF FUNCTIONS
    addTodo: (state, action) => {
      const newTodo = {
        id: nanoid(),
        task: action.payload,
        isDone: false,
      };
      state.Todos.push(newTodo);
    },
    deleteTodo: (state, action) => {
      state.Todos = state.Todos.filter((todo) => {
        return todo.id != action.payload;
      });
    },
    markAsDone: (state, action) => {
      state.Todos = state.Todos.map((todo) => {
        if (todo.id === action.payload) {
          todo.isDone = true;
          return todo;
        } else {
          return todo;
        }
      });
    },
  },
});
// creates actions automatically for all the todo slice reducers
export const { addTodo, deleteTodo, markAsDone } = todoSlice.actions;
export default todoSlice.reducer;
