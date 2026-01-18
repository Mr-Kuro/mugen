import { StoreStateT } from ".";
import { StoreActionsT } from ".";
import { TodoActionsEnum, TodoActionsT, reducer as todoReducer } from "./todo";
import { UserActionsEnum, UserActionsT, reducer as userReducer } from "./user";

export const reducer = (
  state: StoreStateT,
  action: StoreActionsT
): StoreStateT => {
  if (action.type in TodoActionsEnum) {
    return {
      ...state,
      ...todoReducer(state, action as TodoActionsT),
    };
  } else if (action.type in UserActionsEnum) {
    return {
      ...state,
      ...userReducer(state, action as UserActionsT),
    };
  }
  console.error("Action not supported");
  return state;
};
