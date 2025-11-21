import * as React from "react";
import { useEffect } from "react";
import { useForm } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";

export const siteInfoFields = [
  { name: "siteName", label: "Site Name", type: "text", colSpan: 5 },
  { name: "landlord", label: "Landlord", type: "text", colSpan: 3 },
  { name: "market", label: "Market", type: "text", colSpan: 4 },
  { name: "address1", label: "Address 1", type: "text", colSpan: 5 },
  { name: "manager", label: "Manager", type: "text", colSpan: 3 },
  { name: "division", label: "Division", type: "text", colSpan: 2 },
  { name: "latitude", label: "Latitude", type: "text", colSpan: 2 },
  { name: "address2", label: "Address 2", type: "text", colSpan: 5 },
  { name: "telephone", label: "Telephone", type: "text", colSpan: 3 },
  { name: "region", label: "Region", type: "text", colSpan: 2 },
  { name: "longitude", label: "Longitude", type: "text", colSpan: 2 },
  { name: "city", label: "City", type: "text", colSpan: 5 },
  { name: "opened", label: "Opened", type: "text", colSpan: 3 },
  { name: "type", label: "Type", type: "text", colSpan: 2 },
  { name: "fixtureFormat", label: "F Format", type: "text", colSpan: 2 },
  { name: "county", label: "County", type: "text", colSpan: 5 },
  { name: "expiration", label: "Expiration", type: "text", colSpan: 3 },
  { name: "number", label: "Number", type: "text", colSpan: 2 },
  { name: "salesSF", label: "Sales SF", type: "text", colSpan: 2 },
  { name: "state", label: "State", type: "text", colSpan: 3, width: 4 },
  { name: "zipCode", label: "ZIP Code", type: "text", colSpan: 2 },
  { name: "closed", label: "Closed", type: "text", colSpan: 3 },
  { name: "former", label: "Former", type: "text", colSpan: 2 },
  { name: "footage", label: "Footage", type: "text", colSpan: 2 },
  { name: "country", label: "Country", type: "text", colSpan: 5 },
  { name: "location", label: "Location", type: "text", colSpan: 3 },
  { name: "full", label: "Full", type: "text", colSpan: 2 },
  { name: "partial", label: "Partial", type: "text", colSpan: 2 },
];

interface SiteDetailsProps {
  data?: any; // API response data
}

export function SiteDetails({ data }: SiteDetailsProps) {
  // Create default values from siteInfoFields, but populate with API data if available
  const getDefaultValues = () => {
    const defaults = Object.fromEntries(siteInfoFields.map((f) => [f.name, ""]));
    
    // If we have API data, populate the form fields
    if (data) {
      // console.log("Populating form with API data:", data);
      const response = data.data.details;
      // console.log(response);
      
      // Map API response fields to form fields
      // Adjust these mappings based on your actual API response structure
      return {
        ...defaults,
        siteName: response.siteName || response.site_name || "NA",
        landlord: response.landlord || "NA",
        market: response.market || "NA",
        address1: response.address1 || "NA",
        manager: response.manager || "NA",
        division: response.division || "NA",
        latitude: response.latitude || "NA",
        address2: response.address2 || response.address_2 || "NA",
        telephone: response.telephone || response.phone || "NA",
        region: response.region || "NA",
        longitude: response.longitude || "NA",
        city: response.city || "NA",
        opened: response.opened || response.openedDate || "NA",
        type: response.type || "NA",
        fixtureFormat: response.fixtureFormat || response.fixture_format || "NA",
        county: response.county || "NA",
        expiration: response.expiration || response.expirationDate || "NA",
        number: response.number || response.siteNumber || "NA",
        salesSF:  response.salesSF || response.sales || "NA",
        state: response.state || "NA",
        zipCode: response.zipCode || response.zip_code || "NA",
        closed: response.closed || response.closedDate || "NA",
        former: response.former || "NA",
        footage: response.footage || "NA",
        country: response.country || "NA",
        location: response.location || "NA",
        full: response.full || "NA",
        partial: response.partial || "NA",
      };
    }
    
    return defaults;
  };

  const form = useForm({
    defaultValues: getDefaultValues(),
    onSubmit: async (values) => {
      console.log("Submitted:", values);
      alert("Form submitted!");
    },
  });

  // Update form values when data changes
  useEffect(() => {
    if (data) {
      console.log("Updating site details form with new data:", data);
      const newValues = getDefaultValues();
      
      // Update each field individually using proper typing
      siteInfoFields.forEach((field) => {
        const value = (newValues as any)[field.name];
        if (value !== undefined) {
          form.setFieldValue(field.name as any, value);
        }
      });
    }
  }, [data]);

  const colSpanClass = (n: number) => `col-span-${n}`;
  const getInputWidthClass = (feildName: string) => {
    switch (feildName) {
      case "state":
        return "w-32";
      case "market":
        return "w-20";
      default:
        return "w-28";
    }
  }

  return (
    <div className="p-4 bg-orange-100">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="grid grid-cols-12 gap-x-2 gap-y-4"
      >
        {siteInfoFields.map((field) => (
          <form.Field
            key={field.name}
            name={field.name}
            children={(f) => (
              <div
                className={`${colSpanClass(field.colSpan)} flex items-center`}
              >
                <label
                  className={`text-sm font-medium text-gray-700 whitespace-nowrap text-center ${
                    getInputWidthClass(field.name) 
                  }`}
                >
                  {field.label}:
                </label>
                <InputText
                  value={f.state.value}
                  onChange={(e) => f.handleChange(e.target.value)}
                  className="w-full h-8"
                />
              </div>
            )}
          />
        ))}
      </form>
    </div>
  );
}
