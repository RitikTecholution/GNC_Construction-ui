import React, { useState } from "react";
import { TabView, TabPanel } from "primereact/tabview";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import StorePlanner from "./tabs/store-planner-tab";
import SignTab from "./tabs/sign-tab";
import UtilitiesTab from "./tabs/utilities-tab";
import PermitExpeditorTab from "./tabs/permit-expeditor-tab";

// Main Tab Container
export default function ProjectTabs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="bg-[#CEF5DB] border border-gray-400">
      <TabView
        activeIndex={activeIndex}
        onTabChange={(e) => setActiveIndex(e.index)}
        className="bg-[#CEF5DB]"
      >
        <TabPanel
          header="Store Planner"
          headerStyle={{ backgroundColor: "#CEF5DB" }}
        >
          <StorePlanner />
        </TabPanel>

        <TabPanel header="Sign">
          <SignTab />
        </TabPanel>
         <TabPanel header="Permit Expeditor">
          <PermitExpeditorTab />
        </TabPanel>
        <TabPanel
          header="Utilites"
          headerStyle={{ backgroundColor: "#CEF5DB" }}
        >
          <UtilitiesTab />
        </TabPanel>
      </TabView>
    </div>
  );
}
