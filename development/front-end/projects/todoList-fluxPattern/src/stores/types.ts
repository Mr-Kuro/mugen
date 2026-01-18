import { Dispatch } from "react";
import { StoreActionsT } from ".";
import { TodoStateI } from "./todo";
import { UserStateI } from "./user";

export interface StoreStateT extends TodoStateI, UserStateI {}

export type ApplicationStoreT = {
  state: StoreStateT;
  dispatch: Dispatch<StoreActionsT>;
};
