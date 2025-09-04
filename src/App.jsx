import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import "./App.css";
import "./assets/style.css";
import { Approutes } from "./app/routes/Approutes";
import { auth } from "./app/config/firebase";
import { useSelector } from "react-redux";

function App() {
  const loginState = useSelector((state) => state.loginstate);

  const isAuth = localStorage.getItem("isAuth");

  return (
    <>
      <Approutes isAuth={isAuth} />
    </>
  );
}

export default App;
