import { useContext } from "react";
import { ApplicationStore } from "../stores";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const thereAreLoggedUser =
    useContext(ApplicationStore).state.loggedUser?.id !== 0;
  const navigate = useNavigate();

  navigate(thereAreLoggedUser ? "/todos" : "/signin");
  console.log("Home");

  return <></>;
};
