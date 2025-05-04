import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Detail from "./pages/Detail/Detail";
import Layout from "./components/Layout";
import Home from "./pages/Home/Home";

function Router() {
  return (
    <Suspense fallback={<div>Loading Halaman...</div>}>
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
