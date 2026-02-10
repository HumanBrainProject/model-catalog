import { Outlet } from "react-router";

import PageHeader from "../components/PageHeader";

function Root() {

  return (
    <>
      <PageHeader />
      <Outlet />
    </>
  );
}

export default Root;
