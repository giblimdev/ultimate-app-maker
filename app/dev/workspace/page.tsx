import React from "react";
import DevInfoTable from "./DevInfo";
import { RoadmapDisplay } from "./RoadmapDisplay";
import SenarioWorkSpace from "./SenarioWorkSpace";

function page() {
  return (
    <div>
      <DevInfoTable />

      <RoadmapDisplay />
      <SenarioWorkSpace />
    </div>
  );
}

export default page;
