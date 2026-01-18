export type UserT = {
  id: number;
  name: string;
  username: string;
  email: string;
  password: string;
};

export interface UserStateI {
  users: UserT[];
  loggedUser: UserT;
}
