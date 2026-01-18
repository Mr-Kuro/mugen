import { Dispatch } from "react";
import { StoreActionsT } from "../../../../stores";
import { StoreActionsEnum } from "../../../../stores";
import styles from "./TodoListTable.module.css";
import { TodoT } from "../../../../stores/todo";
import { timingOpt } from "../../../../utils/store-functions";

type TodoListTableProps = {
  todo: TodoT;
  dispatch: Dispatch<StoreActionsT>;
  todoIndex?: number;
};

export const TodoListTable = ({ todo, dispatch }: TodoListTableProps) => {
  const onRemoveNotification = () => {
    dispatch({
      type: StoreActionsEnum.REMOVE_TODO,
      payload: todo.id,
    });
  };

  const onToggleTodo = () => {
    dispatch({
      type: StoreActionsEnum.TOGGLE_TODO,
      payload: todo.id,
    });
  };

  const convertedTiming = () => {
    const filteredOpt = timingOpt.reduce((prev, curr) => {
      return todo.timing / curr.value < 1 ? prev : curr;
    }, timingOpt[0]);

    const convertedTiming = {
      value: todo.timing / filteredOpt.value,
      label: filteredOpt.label,
    };

    return convertedTiming;
  };

  return (
    <>
      <tr>
        <td className={styles.content_area}>
          <p>
            {convertedTiming().value} - {convertedTiming().label}
          </p>
        </td>
        <td
          className={styles.content_area + " " + styles.status_area}
          style={{
            color: todo.status === "pending" ? "orange" : "lightgreen",
          }}
        >
          <p>{todo.status}</p>
        </td>
        <td className={styles.content_area}>
          <h4>{todo.title ? todo.title : "-"}</h4>
        </td>
        <td className={styles.content_area}>
          <p>{todo.message ? todo.message : "-"}</p>
        </td>
        <td className={styles.actions_area}>
          <button className={styles.actions} onClick={onRemoveNotification}>
            -
          </button>
          <button onClick={onToggleTodo}>+</button>
        </td>
      </tr>
    </>
  );
};
