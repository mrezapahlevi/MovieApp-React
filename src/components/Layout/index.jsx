import React, { useEffect } from "react";

function Layout({ title, children }) {
  useEffect(() => {
    document.title = `MovieApp | ${title ? title : "Loading"}`;
  });
  return <div>{children}</div>;
}

export default Layout;
