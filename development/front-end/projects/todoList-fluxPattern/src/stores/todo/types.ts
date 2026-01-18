
export type TodoT = {
  id: number;
  userId: number;
  status: "checked" | "pending";
  title: string;
  message: string;
  timing: number;
};

export interface TodoStateI {
  todos: TodoT[];
}