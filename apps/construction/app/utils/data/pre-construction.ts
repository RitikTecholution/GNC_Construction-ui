import { CostingFormData } from "@libs/ui";

// Design Section
const DESIGN_SECTION_DEFINITION: CostingFormData = {
    label: "Design",
    name: "design",
    fields: [
      {
        name: "architectOrEngineer",
        label: "Architect or Engineer",
      },
      {
        name: "siteSurvey",
        label: "Site Survey",
      },
      {
        name: "hvacSurvey",
        label: "HVAC Survey",
      },
      {
        name: "permitExpeditor",
        label: "Permit Expeditor",
      },
      {
        name: "permits",
        label: "Permits",
      },
      {
        name: "caddTime",
        label: "CADD Time",
      },
    ],
  };
  
  // Signage Section
  const SIGNAGE_SECTION_DEFINITION: CostingFormData = {
    label: "Signage",
    name: "signage",
    fields: [
      {
        name: "firstStorefrontSign",
        label: "First Storefront Site",
      },
      {
        name: "secondStorefrontSign",
        label: "Second Storefront Sign",
      },
      {
        name: "awning",
        label: "Awning",
      },
      {
        name: "bladeSign",
        label: "Blade Sign",
      },
      {
        name: "pylonOrMonumentSign",
        label: "Pylon / Monument Sign",
      },
    ],
  };
  
  // Fixtures Section
  const FIXTURES_SECTION_DEFINITION: CostingFormData = {
    label: "Fixtures",
    name: "fixtures",
    fields: [
      {
        name: "RefacePackageMisc",
        label: "Reface Package - MISC",
      },
      {
        name: "fullFixturesPackage",
        label: "Full Fixtures Package",
      },
    ],
  };
  
  // Lighting Materials Section
  const LIGHTING_MATERIALS_SECTION_DEFINITION: CostingFormData = { 
    label: "Lighting Materials",
    name: "lightingMaterials",
    fields: [
      {
        name: "accentLightingPackage",
        label: "Accent Lighting Package",
      },
      {
        name: "fullLightingPackage",
        label: "Full Lighting Package",
      },
    ],
  };
  
  // Flooring Materials Section
  const FLOORING_MATERIALS_SECTION_DEFINITION: CostingFormData = { 
    label: "Flooring Materials",
    name: "flooringMaterials",
    fields: [
      {
        name: "flooringTile",
        label: "Flooring Tile",
      },
      {
        name: "storefrontTile",
        label: "Storefront Tile",
      },
    ],
  };
  
  // Miscellaneous Section
  const MISCELLANEOUS_SECTION_DEFINITION: CostingFormData = { 
    label: "Miscellaneous",
    name: "miscellaneous",
    fields: [
      {
        name: "plexiOpenSupply",
        label: "Plexi open Supply",
      },
      {
        name: "bawPlastics",
        label: "Baw Plastics",
      },
      {
        name: "firstGrille",
        label: "First Grille",
      },
      {
        name: "medecoLock",
        label: "Medeco Lock",
      },
      {
        name: "freezerAndIceMachine",
        label: "Freezer and Ice Machine",
      },
      {
        name: "secondCrille",
        label: "Second Crille",
      },
      {
        name: "cooler",
        label: "Cooler",
      },
      {
        name: "graphics",
        label: "Graphics",
      },
      {
        name: "mainframe",
        label: "Main Frame",
      },
      {
        name: "FranchisePos",
        label: "Franchise POS",
      },
    ],
  };
  
  // All sections array
 export const PRECONSTRUCTION_SECTION_DEFINITIONS: CostingFormData[] = [
    DESIGN_SECTION_DEFINITION,
    SIGNAGE_SECTION_DEFINITION,
    FIXTURES_SECTION_DEFINITION,
    LIGHTING_MATERIALS_SECTION_DEFINITION,
    FLOORING_MATERIALS_SECTION_DEFINITION,
    MISCELLANEOUS_SECTION_DEFINITION,
  ];