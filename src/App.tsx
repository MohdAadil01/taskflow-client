import React from "react";
import AppRouter from "./routes";
import { getCurrentUser } from "./services/authService";

function App() {
  getCurrentUser();
  return (
    <>
      <AppRouter />
    </>
  );
}

export default App;
