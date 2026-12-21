import { useState } from "react";

import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import Alert from "./components/Alert";
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#0f1129";
      showAlert("Dark mode has been enable", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "#f1e0e0";
      showAlert("Light mode has been enable", "success");
    }
  };
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500); //here sec is in milisecond
  };
  return (
    <>
      <BrowserRouter basename="my-app">
        <Navbar Title="Text~Changer" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <Routes>
          <Route
            exact path="/About"
            element={<About mode={mode} toggleMode={toggleMode} />}
          />
          <Route
            exact path="/"
            element={
              <TextForm
                mode={mode}
                toggleMode={toggleMode}
                showAlert={showAlert}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
