import React from "react";
import Layout from "../../components/Layout";
import NowPlaying from "../../components/HomePage/NowPlaying";
import Trending from "../../components/HomePage/Trending";
import Popular from "../../components/HomePage/Popular/Popular";

function Home() {
  return (
    <Layout title="Home">
      <NowPlaying />
      <Trending />
      <Popular />
    </Layout>
  );
}

export default Home;
