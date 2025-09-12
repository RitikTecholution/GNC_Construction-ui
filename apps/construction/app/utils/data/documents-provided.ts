
import { CostingFormData } from "@libs/ui";


  // Documents Section
 export const DOCUMENTS_SECTION_DEFINITION: CostingFormData = { 
    label: "Documents",
    name: "documentsProvided",
    fields: [
      {
        name: "asBuilts",
        label: "As-Builts",
      },
      {
        name: "constructionExhibit",
        label: "Construction Exhibit",
      },
      {
        name: "constructionResponsibilityMatrix",
        label: "Construction Responsibility Matrix",
      },
      {
        name: "designCriteria",
        label: "Design Criteria",
      },
      {
        name: "electronicMail",
        label: "Electronic Mall",
      },
      {
        name: "photographs",
        label: "Photographs",
      },
      {
        name: "spaceDrawings",
        label: "Space Drawings",
      },
      {
        name: "other",
        label: "Others",
      },
    ],
  };
  
  // Construction Costs Section
 export const CONSTRUCTION_COSTS_SECTION_DEFINITION: CostingFormData = {
    label: "Construction Costs Inclusions",
    name: "constructionCostInclusions",
    fields: [
      { name: "ceramicFlooring", label: "Ceramic Flooring" },
      { name: "concrete", label: "Concrete" },
      { name: "demisingWalls", label: "Demising Walls" },
      { name: "demolition", label: "Demolition" },
      { name: "drinkingFountain", label: "Drinking Fountain" },
      { name: "dropCeiling", label: "Drop Ceiling" },
      { name: "drywallCeiling", label: "Drywall Ceiling" },
      { name: "ductWork", label: "Duct Work" },
      { name: "electricPanels", label: "Electric panels" },
      { name: "electricService", label: "Electric Service" },
      { name: "exteriorStorefront", label: "Exterior Storefront" },
      { name: "fireAlarm", label: "Fire Alarm" },
      { name: "fixtureRelocation", label: "Fixture Relocation" },
      { name: "floorcuts", label: "Floorcuts" },
      { name: "flooringPreparation", label: "Flooring Preparation" },
      { name: "generalLighting", label: "General Lighting" },
      { name: "hvacUnit", label: "HVAC Unit" },
      { name: "interiorStoreFront", label: "Interior Storefront" },
      { name: "mopSink", label: "Mop Sink" },
      { name: "newFixtures", label: "New Fixtures" },
      { name: "requiredSubs", label: "Required Subs" },
      { name: "sprinklers", label: "Sprinklers" },
      { name: "stockroomWall", label: "Stockroom Wall" },
      { name: "storeFrontTile", label: "Storefront Tile" },
      { name: "toiletRooms", label: "Toilet Rooms" },
      { name: "unionWages", label: "Union Wages" },
      { name: "lvtFlooring", label: "LVT Flooring" },
    ],
  };