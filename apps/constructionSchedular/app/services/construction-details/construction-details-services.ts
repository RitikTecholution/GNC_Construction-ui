import { apiConnector } from "@libs/services";

const BASE_URL = process.env.VITE_ESTIMATION_SERVICE_BASE_URL || "";

// Add paralegal option
export const addNewDropdownOptionForParalegal = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/paralegals`,
      { ParalegalName: optionValue },               
        {   
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option:", error);
    throw error;
  }
};

export const addNewDropdownOptionForRepresentative = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/representatives`,
      { RepresentativeName: optionValue },               
        {   
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option:", error);
    throw error;
  }
};

export const addNewDropdownOptionForLeaseStatus = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/lease-statuses`,
      { leaseStatusName: optionValue },               
        {   
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option:", error);
    throw error;
  }
};

// Add Distribution option
export const addNewDropdownOptionForDistribution = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/distributions`,
      { distributionName: optionValue },
      {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option:", error);
    throw error;
  }
};

// Add Space Condition option
export const addNewDropdownOptionForSpaceCondition = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/space-conditions`,
      { spaceConditionName: optionValue },
      {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option:", error);
    throw error;
  }
};

// Add Project Manager option
export const addNewDropdownOptionForProjectManager = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/project-managers`,
      { fullName: optionValue },
      {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option:", error);
    throw error;
  }
};

// Add Store Planner option
export const addNewDropdownOptionForStorePlanner = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/store-planners`,
      { storePlannerName: optionValue },
      {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option:", error);
    throw error;
  }
};

// Add Store Format option
export const addNewDropdownOptionForStoreFormat = async (
  optionValue: string,
) => {

  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/store-formats`,
      { abbreviation: optionValue },
      {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option (store format):", error);
    throw error;
  }
};

// Add Category option
export const addNewDropdownOptionForCategory = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/categories`,
      { categoryName: optionValue },
      {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option (category):", error);
    throw error;
  }
};

// Add Project Status option
export const addNewDropdownOptionForProjectStatus = async (
  optionValue: string,
) => {
  try {
    const response = await apiConnector(
      "POST",
      `${BASE_URL}/projects/project-statuses`,
      { projectStatusName: optionValue },
      {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error adding new dropdown option (project status):", error);
    throw error;
  }
};