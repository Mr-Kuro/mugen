import { useContext /*, useEffect*/ } from "react";
import { ApplicationStoreT, ApplicationStore } from "../../../stores";
import styles from "./TodoListContainer.module.css";
import { Link } from "react-router-dom";
import { TodoListTable } from "./components/TodoListTable";
import { TodoT } from "../../../stores/todo/types";

export const TodoListContainer = () => {
  const { state, dispatch } = useContext<ApplicationStoreT>(ApplicationStore);

  const todosByLoggedUser = state.todos.filter(
    (todo) => todo.userId === state.loggedUser!.id
  );

  const renderTableHeader = () =>
    todosByLoggedUser[0] ? (
      Object.keys({ ...todosByLoggedUser[0], actions: 0 }).map((key) =>
        key === "id" || key === "userId" ? undefined : (
          <th className={styles.titles} key={key}>
            {key}
          </th>
        )
      )
    ) : (
      <th>
        <Link to={"/create"}>Add a new ToDo...</Link>
      </th>
    );

  return (
    <div className={styles.table_container}>
      <div>
        <p>{state.loggedUser?.username}</p>
        <p> Here are your ToDoList:</p>
      </div>
      <audio
        id="audio"
        src="../assets/sounds/notification.mp3"
        hidden={true}
      ></audio>
      <table className={styles.table}>
        <thead>
          <tr>{renderTableHeader()}</tr>
        </thead>
        <tbody>
          {[...todosByLoggedUser].reverse().map((todo: TodoT) => (
            <TodoListTable key={todo.id} todo={todo} dispatch={dispatch} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
