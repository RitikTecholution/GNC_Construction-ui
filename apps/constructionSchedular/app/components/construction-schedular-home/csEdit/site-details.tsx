import * as React from "react";
import { useEffect } from "react";
import { useForm } from "@tanstack/react-form";
import { InputText } from "primereact/inputtext";

export const siteInfoFields = [
  { name: "siteName", label: "Site Name", type: "text", colSpan: 5 },
  { name: "landlord", label: "Landlord", type: "text", colSpan: 3 },
  { name: "market", label: "Market", type: "text", colSpan: 4 },
  { name: "address", label: "Address", type: "text", colSpan: 5 },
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
  { name: "sales", label: "Sales SF", type: "text", colSpan: 2 },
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
      // Map API response fields to form fields
      // Adjust these mappings based on your actual API response structure
      return {
        ...defaults,
        siteName: data.siteName || data.site_name || "",
        landlord: data.landlord || "",
        market: data.market || "",
        address: data.address || "",
        manager: data.manager || "",
        division: data.division || "",
        latitude: data.latitude || "",
        address2: data.address2 || data.address_2 || "",
        telephone: data.telephone || data.phone || "",
        region: data.region || "",
        longitude: data.longitude || "",
        city: data.city || "",
        opened: data.opened || data.openedDate || "",
        type: data.type || "",
        fixtureFormat: data.fixtureFormat || data.fixture_format || "",
        county: data.county || "",
        expiration: data.expiration || data.expirationDate || "",
        number: data.number || data.siteNumber || "",
        sales: data.sales || data.salesSF || "",
        state: data.state || "",
        zipCode: data.zipCode || data.zip_code || "",
        closed: data.closed || data.closedDate || "",
        former: data.former || "",
        footage: data.footage || "",
        country: data.country || "",
        location: data.location || "",
        full: data.full || "",
        partial: data.partial || "",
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
                  className={`text-sm font-medium text-gray-700 whitespace-nowrap text-right mr-2 ${
                    field.name === "state" ? "w-40" : "w-28"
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
