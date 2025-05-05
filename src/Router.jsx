import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Detail from "./pages/Detail/Detail";
import Layout from "./components/Layout/Layout";

function Router() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:type/detail/:id" element={<Detail />} />
      </Routes>
    </Suspense>
  );
}

export default Router;
