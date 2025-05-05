import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Detail from "./pages/Detail/Detail";
import Home from "./pages/Home/Home";
import Movies from "./pages/Movies/Movies";
function Router() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:page" element={<Movies />} />
        <Route path="/:type/detail/:id" element={<Detail />} />
      </Routes>
    </Suspense>
  );
}

export default Router;
