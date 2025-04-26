import React from "react";
import Layout from "../../components/Layout";
import NowPlaying from "../../components/HomePage/NowPlaying";

function Home() {
  return (
    <Layout title="Home">
      <NowPlaying />
    </Layout>
  );
}

export default Home;
