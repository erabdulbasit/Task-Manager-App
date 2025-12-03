import { useState } from "react";
import AppContainer from "./components/AppContainer";
import TaskContainer from "./components/TaskContainer";

function App() {
  return (
    <div className=" min-h-screen flex justify-center items-start pt-8 bg-gray-950">
      <AppContainer />
    </div>
  );
}

export default App;
