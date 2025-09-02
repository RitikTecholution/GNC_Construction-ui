
export const formMockData = {
    construction: {
      electrical: {
        accentLighting: { isChecked: true, value: 142.7 },
        gateways: { isChecked: false, value: 132.4 },
        electricalPanel: { isChecked: true, value: 192.9 },
        exitLighting: { isChecked: false, value: 103.8 },
        lighting: { isChecked: true, value: 162.3 },
        outlets: { isChecked: false, value: 147.6 },
        gfiTile: { isChecked: true, value: 117.5 },
      },
      fireSuppression: {
        fireAlarm: { isChecked: false, value: 135.3 },
        existingSprinklersModification: { isChecked: true, value: 168.4 },
        newSprinklers: { isChecked: true, value: 173.6 },
      },
      flooring: {
        compositeSlab: { isChecked: false, value: 191.1 },
        floorPreparation: { isChecked: true, value: 109.7 },
        flooring: { isChecked: false, value: 166.2 },
      },
      hvac: {
        hvacCompositeSlab: { isChecked: false, value: 121.9 },
        hvacFloorPreparation: { isChecked: true, value: 182.6 },
        hvacFlooring: { isChecked: false, value: 159.4 },
      },
      storefront: {
        storefrontCompositeSlab: { isChecked: false, value: 188.4 },
        storefrontFloorPreparation: { isChecked: true, value: 104.8 },
        storefrontFlooring: { isChecked: true, value: 197.1 },
      },
      plumbing: {
        plumbingFireAlarm: { isChecked: false, value: 136.8 },
        plumbingExistingSprinklersModification: { isChecked: true, value: 165.2 },
        plumbingGateways: { isChecked: true, value: 118.6 },
      },
      demolition: {
        demolitionFireAlarm: { isChecked: true, value: 140.2 },
        demolitionExistingSprinklersModification: {
          isChecked: false,
          value: 193.3,
        },
        demolitionGateways: { isChecked: true, value: 175.7 },
      },
      ceiling: {
        ceilingFireAlarm: { isChecked: true, value: 169.9 },
        ceilingExistingSprinklersModification: { isChecked: false, value: 122.5 },
        ceilingGateways: { isChecked: true, value: 184.6 },
      },
      walls: {
        wallsFireAlarm: { isChecked: false, value: 111.4 },
        wallsExistingSprinklersModification: { isChecked: true, value: 144.5 },
        wallsGateways: { isChecked: false, value: 190.0 },
      },
      paint: {
        paintFireAlarm: { isChecked: true, value: 127.3 },
        paintExistingSprinklersModification: { isChecked: false, value: 133.8 },
        paintGateways: { isChecked: true, value: 151.9 },
      },
      fixtureInstallation: {
        fixtureInstallationFireAlarm: { isChecked: false, value: 195.2 },
        fixtureInstallationExistingSprinklersModification: {
          isChecked: true,
          value: 145.1,
        },
        fixtureInstallationGateways: { isChecked: false, value: 115.0 },
      },
      Contractor:{
        supervision: { isChecked: true, value: 195.2 },
        perDiem: { isChecked: false, value: 195.2 },
      },
      overheadProfit:{
        overheadAndProfit: { isChecked: true, value: 195.2 },
      },
      equipment: {
        equipmentFireAlarm: { isChecked: true, value: 163.4 },
        equipmentExistingSprinklersModification: {
          isChecked: false,
          value: 175.3,
        },
        equipmentGateways: { isChecked: true, value: 123.1 },
      },
      cleaning: {
        cleaningExistingSprinklersModification: {
          isChecked: false,
          value: 135.6,
        },
        cleaningGateways: { isChecked: true, value: 178.4 },
      },
      contractor: {
        supervision: { isChecked: true, value: 178.4 },
        perDiem: { isChecked: false, value: 150.00 },
      }
    },
    preConstruction: {
      design: {
        architectEngineer: { isChecked: true, value: 134.7 },
        siteSurvey: { isChecked: false, value: 187.2 },
        hvacSurvey: { isChecked: false, value: 157.1 },
        permitExpeditor: { isChecked: true, value: 191.9 },
        permits: { isChecked: false, value: 106.4 },
        caddTime: { isChecked: true, value: 115.7 },
      },
      signage: {
        firstStorefrontSite: { isChecked: false, value: 144.1 },
        secondStorefrontSign: { isChecked: true, value: 165.5 },
        awning: { isChecked: true, value: 141.0 },
        bladeSign: { isChecked: false, value: 178.6 },
        pylonMonumentSign: { isChecked: true, value: 109.4 },
      },
      fixtures: {
        refacePackage: { isChecked: true, value: 140.8 },
        fullFixturesPackage: { isChecked: false, value: 156.3 },
      },
      lightingMaterials: {
        accentLightingPackage: { isChecked: false, value: 169.5 },
        fullLightingPackage: { isChecked: true, value: 126.2 },
      },
      flooringMaterials: {
        flooringTile: { isChecked: true, value: 161.8 },
        storefrontTile: { isChecked: false, value: 138.6 },
      },
      miscellaneous: {
        firstStorefrontSiteMisc: { isChecked: true, value: 192.1 },
        cooler: { isChecked: false, value: 175.6 },
        graphics: { isChecked: true, value: 134.0 },
        mainframe: { isChecked: false, value: 123.3 },
      },
    },
    documentsProvided: {
      documents: {
        asBuilts: true,
        constructionExhibit: false,
        constructionResponsibilityMatrix: true,
        designCriteria: true,
        electronicMall: false,
        photographs: true,
        spaceDrawings: false,
        others: true,
      },
      constructionCostInclusion: {
        ceramicFlooring: { isChecked: false, value: 106.6 },
        concrete: { isChecked: true, value: 147.3 },
        demisingWalls: { isChecked: true, value: 153.8 },
        demolition: { isChecked: false, value: 187.4 },
        drinkingFountain: { isChecked: true, value: 140.5 },
        topCeiling: { isChecked: false, value: 159.2 },
      },
    },
    projectDetails: {
      estinamtionNumber: "EST-20250825-001",
      siteNumber: "SN-45678",
      siteName: "Downtown Mall Expansion",
      city: "San Diego",
      state: "California",
      country: "USA",
      projectManager: "Alice",
      location: "North Wing",
      category: "Retail Renovation",
      spaceCondition: "Vacant",
      duration: "6 months",
      factor: "1.2",
      footage: "15000",
      length: "120",
      width: "125",
      exitLights: "10",
    },
  };
  
