import { Outlet } from "react-router-dom";
import "./App.css";
import { Header } from "./components/header/Header";
import { StoreContextProvider } from "./stores";
import audio from "./assets/notification.mp3";

function App() {

  return (
    <>
      <StoreContextProvider>
        <audio id="audio" src={audio} hidden></audio>
        <Header />
        <Outlet />
      </StoreContextProvider>
    </>
  );
}

export default App;
