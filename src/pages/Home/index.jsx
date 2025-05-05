import React from "react";
import Layout from "../../components/Layout";
import NowPlaying from "../../components/HomePage/NowPlaying";
import Popular from "../../components/HomePage/Popular/Popular";
import Trending from "../../components/HomePage/Trending/Trending";
import Upcoming from "../../components/HomePage/Upcoming/Upcoming";
import People from "../../components/HomePage/People/People";

function Home() {
  return (
    <Layout title="Home">
      <NowPlaying />
      <Trending />
      <Popular />
      <Upcoming />
      <People />
    </Layout>
  );
}

export default Home;
