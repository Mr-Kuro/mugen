import { Link } from "react-router-dom";
import {
  UserActions,
  useAppDispatch,
  useGetLoggedUser,
  useGetTodosCount,
} from "@/store";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@radix-ui/react-navigation-menu";
import { Button } from "../ui/button";

export const Header = () => {
  const dispatch = useAppDispatch();
  const { id } = useGetLoggedUser();
  const todoesCount = useGetTodosCount();

  const buttonProps = {
    disabled: id === 0,
    className: "bg-transparent text-black hover:bg-gray-100 p-2",
  };

  const gridTC = id ? "grid-cols-3" : "grid-cols-2";

  return (
    <header className="flex justify-around flex-wrap items-center shadow-sm gap-2 p-4 dark:bg-gray-800 z-10 top-0 left-0">
      <h1>TodoList</h1>

      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem
            className={`grid ${gridTC} gap-2 w-fit text-nowrap min-w-[12rem]`}
          >
            <NavigationMenuLink>
              <Button {...buttonProps}>
                <Link to="/todoes/create"> Add Todo </Link>
              </Button>
            </NavigationMenuLink>
            <NavigationMenuLink>
              <Button {...buttonProps}>
                <Link to="/todoes">
                  Todoes{" "}
                  {!!todoesCount && (
                    <span>
                      <small className="text-xs align-top">
                        {todoesCount}*
                      </small>
                    </span>
                  )}
                </Link>
              </Button>
            </NavigationMenuLink>
            {id ? (
              <NavigationMenuLink>
                <Button
                  {...buttonProps}
                  disabled={false}
                  onClick={() => {
                    dispatch({
                      type: UserActions.SIGN_OUT,
                      payload: undefined,
                    });
                  }}
                >
                  Sign Out
                </Button>
              </NavigationMenuLink>
            ) : null}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
};

// {/* <nav
//   style={{
//     width: "100%",
//     maxWidth: "20rem",
//     minWidth: "10rem",
//     display: "flex",
//     justifyContent: "space-around",
//     alignItems: "center",
//   }}
// >
//   <Link to="/create">Add Todo</Link>
//   <Link to="/todos">
//     Todos {!!todosCount && <span>{todosCount}</span>}
//   </Link>

//   {id ? (
//     <button
//       onClick={() => {
//         dispatch({
//           type: UserActions.SIGN_OUT,
//           payload: undefined,
//         });
//       }}
//     >
//       Sign Out
//     </button>
//   ) : null}
// </nav> */}
