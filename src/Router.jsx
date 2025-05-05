import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Detail from "./pages/Detail/Detail";
import Layout from "./components/Layout";

function Router() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<Layout title={"Detail"} />}>
          <Route path="/:type/detail/:id" element={<Detail />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default Router;
