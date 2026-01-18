import { Link } from "react-router-dom";
import { useTodosCount } from "../../utils/store-hooks";
import { useContext } from "react";
import { ApplicationStore, StoreActionsEnum } from "../../stores";

export const Header = () => {
  const {
    dispatch,
    state: {
      loggedUser: { id },
    },
  } = useContext(ApplicationStore);
  const todosCount = useTodosCount();

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      <h1>TodoList</h1>
      <nav
        style={{
          width: "100%",
          maxWidth: "20rem",
          minWidth: "10rem",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <Link to="/create">Add Todo</Link>
        <Link to="/todos">
          Todos {!!todosCount && <span>{todosCount}</span>}
        </Link>

        {id ? (
          <button
            onClick={() => {
              dispatch({
                type: StoreActionsEnum.SIGN_OUT,
                payload: undefined,
              });
            }}
          >
            Sign Out
          </button>
        ) : null}
      </nav>
    </div>
  );
};
