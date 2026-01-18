import { UserActionsEnum, UserActionsT, UserStateI } from ".";

export const reducer = (
  state: UserStateI,
  action: UserActionsT
): UserStateI => {
  switch (action.type) {
    case UserActionsEnum.SIGN_UP:

      return {
        ...state,
        users: [...state.users, action.payload],
      };
    case UserActionsEnum.SIGN_IN: {

      const loggedUser = state.users.find(
        (user) =>
          user.username === action.payload.username &&
          user.password === action.payload.password
      ) ?? state.loggedUser;

      return {
        ...state,
        // this function actually don't work
        // we need to find the bug who is breaking this find function and fix it.
        loggedUser: loggedUser,
      };
    }
    case UserActionsEnum.SIGN_OUT:
      return {
        ...state,
        loggedUser: {} as UserStateI["loggedUser"],
      };
    default:
      console.error("Action not supported");
      return state;
  }
};
