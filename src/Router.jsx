import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Detail from "./pages/Detail/Detail";
import Home from "./pages/Home/Home";
import Movies from "./pages/Movies/Movies";
import Genre from "./pages/Genre/Genre";
import Search from "./pages/Search/Search";
function Router() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/:type/:page" element={<Movies />} />
        <Route path="/:type/:page/genre/:genre" element={<Movies />} />
        <Route path="/genre/:type" element={<Genre />} />
        <Route path="/:type/detail/:id" element={<Detail />} />
      </Routes>
    </Suspense>
  );
}

export default Router;
