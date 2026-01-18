import { Outlet } from "react-router-dom";
import { Header } from "./components/header/Header";
import { GateUser } from "./components/gate/GateUser";

function App() {
  return (
    <>
      <GateUser>
        <Header />
        <Outlet />
      </GateUser>
    </>
  );
}

export default App;
