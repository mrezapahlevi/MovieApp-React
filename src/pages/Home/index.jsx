import React from "react";
import Layout from "../../components/Layout";
import NowPlaying from "../../components/HomePage/NowPlaying";
import Trending from "../../components/HomePage/Trending";

function Home() {
  return (
    <Layout title="Home">
      <NowPlaying />
      <Trending />
    </Layout>
  );
}

export default Home;
