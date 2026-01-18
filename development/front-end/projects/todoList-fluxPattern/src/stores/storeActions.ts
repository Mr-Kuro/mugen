import { TodoActionsEnum } from "./todo";
import { UserActionsEnum } from "./user";
import { TodoActionsT } from "./todo/actions";
import { UserActionsT } from "./user/actions";

export const StoreActionsEnum = {
  ...TodoActionsEnum,
  ...UserActionsEnum,
};

export type StoreActionsEnumT = keyof typeof StoreActionsEnum;

export type Action<T> = {
  type: StoreActionsEnumT;
  payload: T;
};

export type StoreActionsT = TodoActionsT | UserActionsT;