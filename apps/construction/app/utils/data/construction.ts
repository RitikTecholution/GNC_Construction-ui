import { CostingFormData } from "@libs/ui";

const ELECTRICAL_SECTION_DEFINITION: CostingFormData = {
  label: "Electrical",
  name: "electrical",
  fields: [
    {
      name: "accentLighting",
      label: "Accent Lighting",
    },
    {
      name: "cashwrap",
      label: "Cashwrap",
    },
    {
      name: "electricalPanelAndTransformer",
      label: "Electrical Panel and Transformer",
    },
    {
      name: "exitLighting",
      label: "Exit Lighting",
    },
    {
      name: "lighting",
      label: "Lighting",
    },
    {
      name: "outlets",
      label: "Outlets",
    },
    {
      name: "caTitleTwentyFour",
      label: "CA Title 24",
    },
  ],
};

// Fire Suppression Section
const FIRE_SUPPRESION_SECTION_DEFINITION: CostingFormData = {
  label: "Fire Suppression",
  name: "fireSuppression",
  fields: [
    {
      name: "fireAlarm",
      label: "Fire Alarm",
    },
    {
      name: "existingSprinklersModification",
      label: "Existing Sprinklers Modification",
    },
    {
      name: "newSprinklers",
      label: "New Sprinklers",
    },
  ],
};

// Flooring Section
const FLOORING_SECTION_DEFINITION: CostingFormData = {
  label: "Flooring",
  name: "flooring",
  fields: [
    { name: "concreteSlab", label: "Concrete Flooring" },
    // { name: "compositeSlab", label: "Composite Slab" }, // removed this field as it is not there on UX
    { name: "floorPreparation", label: "Floor Preparation" },
    { name: "floorcuts", label: "Floorcuts" },
    { name: "salesAreaFlooring", label: "Sales Area Flooring" },
    { name: "stockroomFlooring", label: "Stockroom Flooring" },
  ],
};

// HVAC Section
const HVAC_SECTION_DEFINITION: CostingFormData = {
  label: "HVAC",
  name: "hvac",
  fields: [
    {
      name: "ductWork",
      label: "Duct Work",
    },
    {
      name: "hvac",
      label: "HVAC",
    },
    {
      name: "lightstat",
      label: "Lightstat",
    },
  ],
};

// Storefront Section
const STORE_FRONT_SECTION_DEFINITION: CostingFormData = {
  label: "Storefront",
  name: "storefront",
  fields: [
    { name: "barricade", label: "Barricade" },
    { name: "bulkhead", label: "Bulkhead" },
    { name: "glass", label: "Glass" },
    { name: "storefrontDrywall", label: "Storefront Drywall" },
    { name: "storefrontSign", label: "Storefront Sign" },
    { name: "storefrontTile", label: "Storefront Tile" },
  ],
};

// Plumbing Section
const PLUMBING_SECTION_DEFINITION: CostingFormData = {
  label: "Plumbing",
  name: "plumbing",
  fields: [
    {
      name: "drinkingFountain",
      label: "Drinking Fountain",
    },
    {
      name: "hotWaterTank",
      label: "Hot Water Tank",
    },
    {
      name: "mopSink",
      label: "Mop Sink",
    },
    {
      name: "misc",
      label: "MISC",
    },
    {
      name: "toiletRoom",
      label: "Toilet Room",
    },
  ],
};

// Demolition Section
const DEMOLITION_SECTION_DEFINITION: CostingFormData = {
  label: "Demolition",
  name: "demolition",
  fields: [
    {
      name: "minorDemolition",
      label: "Minor Demolition",
    },
    {
      name: "partialDemolition",
      label: "Partial Demolition",
    },
    {
      name: "fullDemolition",
      label: "Full Demolition",
    },
    {
      name: "dumpster",
      label: "Dumpster",
    },
  ],
};

// Ceiling Section
const CEILING_SECTION_DEFINITION: CostingFormData = {
  label: "Ceiling",
  name: "ceiling",
  fields: [
    {
      name: "existingCeilingRepadding",
      label: "Existing Ceiling Repading",
    },
    {
      name: "newCeiling",
      label: "New Ceiling",
    },
  ],
};

// Walls Section
const WALLS_SECTION_DEFINITION: CostingFormData = {
  label: "Walls",
  name: "walls",
  fields: [
    {
      name: "demisingWallStuds",
      label: "Demising Wall Studs",
    },
    {
      name: "demisingWallDrywallAndFinishing",
      label: "Demising Wall Drywall and Finishing",
    },
    {
      name: "stockroomWallDoor",
      label: "Stockroom Wall / Door",
    },
  ],
};

// Paint Section
const PAINT_SECTION_DEFINITION: CostingFormData = {
  label: "Paint",
  name: "paint",
  fields: [
  
    {
      name: "paint",
      label: "Paint",
    },
  ],
};

// Fixture Installation Section
const FIXTURE_INSTALLATION_SECTION_DEFINITION: CostingFormData = {
  label: "Fixture Installation",
  name: "fixtureInstallationDto",
  fields: [
    {
      name: "fixtureInstallation",
      label: "Fixture Installation",
    },
    { name: "fixtureReloTempSpace", label: "Fixture Relo/Temp Space" },
    { name: "finishCarpentry", label: "Finish Carpentry" },
    { name: "labor", label: "Labor" }, 
  ],
};

// Contractor Section (new)
 const CONTRACTOR_SECTION_DEFINITION: CostingFormData = {
  label: "Contractor",
  name: "contractor",
  fields: [
    { name: "supervision", label: "Supervision" },
    { name: "perDiem", label: "Per Diem" },
  ],
};

// Cleaning Section
const CLEANINIG_SECTION_DEFINITION: CostingFormData = {
  label: "Cleaning",
  name: "cleaning",
  fields: [
    { name: "cleaning", label: "Cleaning" },
  ],
};

// //city factor
// export const CITY_FACTOR_SECTION_DEFINITION: CostingFormData = {
//   label: "",
//   name: "cityFactor",
//   fields: [
//     { name: "cityFactor", label: "City Factor" },
//   ],
// };

// Overhead and Profit (new section)
export const OVERHEAD_PROFIT_SECTION_DEFINITION: CostingFormData = {
  label: "Overhead and Profit",
  name: "overheadAndProfit",
  fields: [],
};

// All construction sections array
export const CONSTRUCTION_SECTION_DEFINITIONS: CostingFormData[] = [
  ELECTRICAL_SECTION_DEFINITION,
  FIRE_SUPPRESION_SECTION_DEFINITION,
  FLOORING_SECTION_DEFINITION,
  HVAC_SECTION_DEFINITION,
  STORE_FRONT_SECTION_DEFINITION,
  PLUMBING_SECTION_DEFINITION,
  DEMOLITION_SECTION_DEFINITION,
  CEILING_SECTION_DEFINITION,
  WALLS_SECTION_DEFINITION,
  PAINT_SECTION_DEFINITION,
  FIXTURE_INSTALLATION_SECTION_DEFINITION,
  // EQUIPMENT_SECTION_DEFINITION,
  CONTRACTOR_SECTION_DEFINITION,
  CLEANINIG_SECTION_DEFINITION,
  // CITY_FACTOR_SECTION_DEFINITION,
];
