import "./App.css";
import { Provider } from "react-redux";
import { store } from "./app/store";
import Todo from "./components/Todo";
import AddForm from "./components/AddForm";

function App() {
  return (
    <>
      <Provider store={store}>
        <Todo></Todo>
        <AddForm />
      </Provider>
    </>
  );
}

export default App;
