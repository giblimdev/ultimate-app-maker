import React from "react";
import TeamDevFilesDisplay from "./TeamDevFilesDisplay";
import TeamRoadMap from "./TeamRoadMap";

function page() {
  return (
    <div>
      <TeamRoadMap />
      <TeamDevFilesDisplay />
    </div>
  );
}

export default page;
