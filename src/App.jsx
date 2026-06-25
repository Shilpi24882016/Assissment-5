import React from "react";
import { Route, Routes } from "react-router-dom";
import DashBoard from "./pages/DashBoard";
import Details from "./pages/Details";

function App() {
  return (
    <>
      <Routes>
        <Route index element={<DashBoard />} />
        <Route path="/crypo/details/:id" element={<Details/>}/>
      </Routes>
    </>
  );
}

export default App;
