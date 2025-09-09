export interface Estimation {
  projectDetails: ProjectDetailsData;
  preConstruction: PreConstructionData;
  construction: any;
  documentsProvided: DocumentsProvided;
  constructionCostInclusions: ConstructionCostInclusions;
  comments: string;
  totals: ProjectTotals;
  unlockSegments: boolean;
}

export type ProjectTotals = {
  preConstructionTotal: number;
  constructionTotal: number;
  totalProjectCostEstimation: number;
};

export type EstimationListItem = {
  estimationNumber: number;
  siteNumber: number;
  siteName: string;
  city: string;
  state: string;
  country: string;
  location: string;
  projectManager: string;
  category: string;
  totalCost: number;
  spaceCondition: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
};

// pre-construction
export interface CostingItem {
  isChecked: boolean;
  value: number;
}

// Each subsection under preConstruction
export interface PreConstructionDesign {
  architectOrEngineer: CostingItem;
  siteSurvey: CostingItem;
  hvacSurvey: CostingItem;
  permitExpeditor: CostingItem;
  permits: CostingItem;
  caddTime: CostingItem;
  designTotal: number;
}

export interface PreConstructionSignage {
  firstStorefrontSign: CostingItem;
  secondStorefrontSign: CostingItem;
  awning: CostingItem;
  bladeSign: CostingItem;
  pylonOrMonumentSign: CostingItem;
  signageTotal: number;
}

export interface PreConstructionFixtures {
  refacePackage: CostingItem;
  fullFixturesPackage: CostingItem;
  fixturesTotal: number;
}

export interface PreConstructionLightingMaterials {
  accentLightingPackage: CostingItem;
  fullLightingPackage: CostingItem;
  lightingMaterialsTotal: number;
}

export interface PreConstructionFlooringMaterials {
  flooringTile: CostingItem;
  storefrontTile: CostingItem;
  flooringMaterialsTotal: number;
}

export interface PreConstructionMiscellaneous {
  plexiOpenSupply: CostingItem;
  bawPlastics: CostingItem;
  firstGrille: CostingItem;
  medecoLock: CostingItem;
  freezerAndIceMachine: CostingItem;
  secondCrille: CostingItem;
  cooler: CostingItem;
  graphics: CostingItem;
  mainframe: CostingItem;
  miscellaneousTotal: number;
}

// Top-level PreConstruction type
export interface PreConstructionData {
  design: PreConstructionDesign;
  signage: PreConstructionSignage;
  fixtures: PreConstructionFixtures;
  lightingMaterials: PreConstructionLightingMaterials;
  flooringMaterials: PreConstructionFlooringMaterials;
  miscellaneous: PreConstructionMiscellaneous;
}

// project details
export interface ProjectDetailsData {
  estimationNumber: number | null;
  siteNumber: number | null;
  siteName: string;
  city: string;
  stateCode: string;
  stateName: string;
  categoryCode: string;
  country: string;
  projectManagerInitials: string;
  projectManagerFullName: string;
  locationCode: string;
  locationName: string;
  categoryName: string;
  spaceConditionCode: string;
  spaceConditionName: string;
  duration: number | null;
  factor: number | null;
  footage: number | null;
  length: number | null;
  width: number | null;
  exitLights: number | null;
}

// construction - any for now

// documents provided and construction cost inclusion
export interface documentsProvideSection {
  isChecked: boolean;
  comment?: string;
}

// Documents Section
export interface DocumentsProvided {
  asBuilts: boolean;
  constructionExhibit: boolean;
  constructionResponsibilityMatrix: boolean;
  designCriteria: boolean;
  electronicMail: boolean;
  photographs: boolean;
  spaceDrawings: boolean;
  other: boolean;
}

// Construction Costs Section
export interface ConstructionCostInclusions {
  comments: string;
  ceramicFlooring: documentsProvideSection;
  concrete: documentsProvideSection;
  demisingWalls: documentsProvideSection;
  demolition: documentsProvideSection;
  drinkingFountain: documentsProvideSection;
  dropCeiling: documentsProvideSection;
  drywallCeiling: documentsProvideSection;
  ductWork: documentsProvideSection;
  electricPanels: documentsProvideSection;
  electricService: documentsProvideSection;
  exteriorStorefront: documentsProvideSection;
  fireAlarm: documentsProvideSection;
  fixtureRelocation: documentsProvideSection;
  floorcuts: documentsProvideSection;
  flooringPreparation: documentsProvideSection;
  generalLighting: documentsProvideSection;
  hvacUnit: documentsProvideSection;
  interiorStoreFront: documentsProvideSection;
  mopSink: documentsProvideSection;
  newFixtures: documentsProvideSection;
  requiredSubs: documentsProvideSection;
  sprinklers: documentsProvideSection;
  stockroomWall: documentsProvideSection;
  storeFrontTile: documentsProvideSection;
  toiletRooms: documentsProvideSection;
  unionWages: documentsProvideSection;
  lvtFlooring: documentsProvideSection;
}
export interface updateEstimationPayload {
  estimationNumber: number | null;
  projectDetails: ProjectDetailsData;
  preConstruction: PreConstructionData;
  construction: any;
  documentsProvided: DocumentsProvided;
  constructionCostInclusions: ConstructionCostInclusions;
  comments: string;
  totals: ProjectTotals;
  unlockSegments: boolean;
}
