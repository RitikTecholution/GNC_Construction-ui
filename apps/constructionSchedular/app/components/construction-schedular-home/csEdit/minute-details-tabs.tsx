import React, { useState } from "react";
import { TabView, TabPanel } from "primereact/tabview";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import StorePlanner from "./tabs/store-planner-tab";
import SignTab from "./tabs/sign-tab";
import UtilitiesTab from "./tabs/utilities-tab";
import PermitExpeditorTab from "./tabs/permit-expeditor-tab";
import PunchListTab from "./tabs/punch-list-tab";
import OsmTab from "./tabs/osm-tab";
import BidsTab from "./tabs/bids-tab";

export default function ProjectTabs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const TABS = [
    { label: "Store Planner", component: <StorePlanner />, bg: true },
    { label: "Sign", component: <SignTab /> },
    { label: "Permit Expeditor", component: <PermitExpeditorTab /> },
    { label: "Utilities", component: <UtilitiesTab />, bg: true },
    { label: "Punchlist", component: <PunchListTab />, bg: true },
    { label: "OSM", component: <OsmTab />, bg: true },
    { label: "Bids", component: <BidsTab />, bg: true }
  ];

  return (
    <div className="bg-[#CEF5DB] border border-gray-400">
      <TabView
        activeIndex={activeIndex}
        onTabChange={(e) => setActiveIndex(e.index)}
        className="bg-[#CEF5DB]"
      >
        {TABS.map((tab, index) => (
          <TabPanel
            key={index}
            header={tab.label}
            headerStyle={tab.bg ? { backgroundColor: "#CEF5DB" } : {}}
          >
            {tab.component}
          </TabPanel>
        ))}
      </TabView>
    </div>
  );
}
