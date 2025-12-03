import * as React from "react";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  User,
  X,
} from "lucide-react";
import { Button } from "primereact/button";
import {
  FieldContactModal,
  LeaseInformationModal,
} from "../construction-schedular-home";
import { IconField } from "primereact/iconfield";
import { AutoComplete } from "primereact/autocomplete";
import { findSearchSite } from "../../services/construction-schedular-form/cs.form.services";
import { Dropdown } from "primereact/dropdown";
interface NavbarProps {
    estimationNumber?: number;
    navigateLeft?: () => void;
    navigateRight?: () => void;
    header?: string;
    storeHeader?: string | any;
}

export function Navbar(props: NavbarProps) {
  const [fieldContactModal, setFieldContactModal] = useState(false);
  const [leaseInfoModal, setLeaseInfoModal] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [siteData, setSiteData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchType = [
    { name: "SiteNumber", code: "SN" },
    { name: "City", code: "CTY" },
    { name: "State", code: "ST" },
    { name: "SiteName", code: "SNM" },
  ];
  const [selectedFilter, setSelectedFilter] = useState(searchType[0]);

  const toggleSearch = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (!isSearchExpanded) {
      // Clear search value when closing
      setSearchValue("");
      setSearchSuggestions([]);
      setSiteData([]);
    }
  };

  const renderSuggestion = (site: any) => {
  return (
    <div className="flex flex-col">
      {/* Top Row */}
      <div className="flex items-center gap-2 text-gray-800 font-semibold">
        <span className="text-lg">#</span>
        <span className="text-lg">{site.siteNumber ?? "Unknown"}</span>
        {site.siteName && (
          <>
            <span className="text-gray-400">•</span>
            <span className="truncate">{site.siteName}</span>
          </>
        )}
      </div>

      {/* Bottom Row */}
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        {site.state && (
          <>
            <span><i className="pi pi-map-marker"></i> {site.state}</span>
            {site.city && <span className="text-gray-400">•</span>}
          </>
        )}

        {site.city && <span>{site.city}</span>}
      </div>
    </div>
  );
};


  const search = async (event: any) => {
    if (!event.query || event.query.trim().length === 0) {
      setSearchSuggestions([]);
      return;
    }

    setIsLoading(true);
    try {
      // Make API call to search sites
      const response = await findSearchSite(
        event.query,
        selectedFilter.name,
        1
      );
      if (!response || !response.data) {
        setSearchSuggestions([]);
        setIsLoading(false);
        return;
      }

      // Extract site information from API response
      const sites = response.data?.data?.items || [];

      setSiteData(sites);
      const suggestions = sites.map((site: any) => {
        return renderSuggestion(site);
      });
      if (suggestions.length === 0) {
        setSearchSuggestions(["No results found"]);
        setSiteData([]);
        return;
      }
      setSearchSuggestions(suggestions);
    } catch (error) {
      console.error("Error fetching search suggestions:", error);
      // Fallback to empty suggestions on error
      setSearchSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionSelect = (e: any) => {
    // Skip if "No results found" is selected
    if (e.value === "No results found") {
      return;
    }

    // Find the selected site from siteData array
    const selectedIndex = searchSuggestions.findIndex(suggestion => suggestion === e.value);
    const selectedSite = siteData[selectedIndex];

    if (selectedSite) {
      // Set the value in search box based on selectedFilter
      let displayValue = "";
      
      switch (selectedFilter.code) {
        case "SN": // SiteNumber
          displayValue = selectedSite.siteNumber?.toString() || "";
          break;
        case "CTY": // City
          displayValue = selectedSite.city || "";
          break;
        case "ST": // State
          displayValue = selectedSite.state || "";
          break;
        case "SNM": // SiteName
          displayValue = selectedSite.siteName || "";
          break;
        default:
          displayValue = selectedSite.siteNumber?.toString() || "";
      }

      // Set the display value in the search box
      setSearchValue(displayValue);

      // If we have a site number, update the URL
      if (selectedSite.siteNumber) {
        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set(
          "estimationNumber",
          selectedSite.siteNumber.toString()
        );

        // Update the browser URL without reloading the page
        window.history.pushState({}, "", currentUrl.toString());

        // Close the search after selection
        setIsSearchExpanded(false);
        setSearchSuggestions([]);
        setSiteData([]);
        
        // Optional: Trigger a page refresh or navigation if needed
        window.location.reload();
      }
    } else {
      console.warn("Could not find selected site data");
    }
  };
  return (
    <div>
      <div className="w-full border-b border-[0.5px] border-gray-200 bg-white px-6 py-3 flex items-center justify-between">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-4">
          {/* Back/Forward Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={props.navigateLeft}
              className="p-1 hover:bg-gray-100 cursor-pointer rounded"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={props.navigateRight}
              className="p-1 hover:bg-gray-100 cursor-pointer rounded"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold">
                {props.estimationNumber}
              </span>
              <span className="text-sm bg-orange-200 text-orange-800 px-2 py-0.5 rounded-md font-semibold">
                {props.header}
              </span>
            </div>

            <span className="text-sm text-gray-600">{props.storeHeader}</span>
          </div>
        </div>
        {/* RIGHT SECTION */}
        <div className="flex items-center gap-3">
          {/* Search Section */}
          {isSearchExpanded ? (
            <div className="flex items-center gap-2">
              <IconField iconPosition="left">
                {/* <InputIcon className="pi pi-search"> </InputIcon> */}
                <AutoComplete
                  placeholder={isLoading ? "Searching..." : "Search"}
                  className="w-96 rounded-md"
                  inputClassName="w-96"
                  value={searchValue}
                  suggestions={searchSuggestions}
                  completeMethod={search}
                  onChange={(e) => setSearchValue(e.value)}
                  onSelect={handleSuggestionSelect}
                  autoFocus
                  disabled={isLoading}
                  delay={1000}
                />
              </IconField>
              <Dropdown
                className="w-40 text-sm"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.value)}
                options={searchType}
                optionLabel="name"
                placeholder="Select a Field"
              />
              <Button
                onClick={toggleSearch}
                tooltip="Close search"
                tooltipOptions={{ position: "bottom" }}
                style={{
                  backgroundColor: "white",
                  border: "1px solid #CBD5E1",
                  padding: "12px",
                }}
                className="border cursor-pointer border-gray-300 bg-white rounded hover:cursor-pointer hover:bg-gray-100"
              >
                <X className="text-black cursor-pointer" size={18} />
              </Button>
            </div>
          ) : (
            <Button
              onClick={toggleSearch}
              tooltip="Search"
              tooltipOptions={{ position: "bottom" }}
              style={{
                backgroundColor: "white",
                border: "1px solid #CBD5E1",
                padding: "12px",
              }}
              className="border border-gray-300 bg-white rounded hover:cursor-pointer hover:bg-gray-100"
            >
              <Search className="text-black" size={18} />
            </Button>
          )}

          <Button
            tooltip="Store capital request"
            tooltipOptions={{ position: "bottom" }}
            style={{
              backgroundColor: "white",
              border: "1px solid #CBD5E1",
              padding: "12px",
            }}
            className="border border-[#CBD5E1] rounded hover:cursor-pointer hover:bg-gray-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
            >
              <path
                d="M4.5499 7.7001H8.0499M4.5499 10.5001H8.0499M4.5499 4.9001H8.0499M10.4999 2.1001L10.4999 14.7001M11.3399 2.1001H5.4599C4.28379 2.1001 3.69574 2.1001 3.24652 2.32898C2.85138 2.53032 2.53012 2.85158 2.32879 3.24672C2.0999 3.69593 2.0999 4.28399 2.0999 5.4601V11.3401C2.0999 12.5162 2.0999 13.1043 2.32879 13.5535C2.53012 13.9486 2.85138 14.2699 3.24652 14.4712C3.69574 14.7001 4.28379 14.7001 5.4599 14.7001H11.3399C12.516 14.7001 13.1041 14.7001 13.5533 14.4712C13.9484 14.2699 14.2697 13.9486 14.471 13.5535C14.6999 13.1043 14.6999 12.5162 14.6999 11.3401V5.4601C14.6999 4.28399 14.6999 3.69593 14.471 3.24672C14.2697 2.85158 13.9484 2.53032 13.5533 2.32898C13.1041 2.1001 12.516 2.1001 11.3399 2.1001Z"
                stroke="#334155"
                stroke-width="1.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Button>

          <Button
            onClick={() => setLeaseInfoModal(true)}
            tooltip="Lease info"
            tooltipOptions={{ position: "bottom" }}
            style={{
              backgroundColor: "white",
              border: "1px solid #CBD5E1",
              padding: "12px",
            }}
            className="border border-[#CBD5E1] rounded hover:cursor-pointer hover:bg-gray-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
            >
              <path
                d="M12.2512 13.9994H13.3012C14.0744 13.9994 14.7012 13.3726 14.7012 12.5994V2.79941C14.7012 2.02622 14.0744 1.39941 13.3012 1.39941H3.50117C2.72797 1.39941 2.10117 2.02622 2.10117 2.79941V12.5994C2.10117 13.3726 2.72797 13.9994 3.50117 13.9994H4.55117M8.40117 13.2994C7.24137 13.2994 6.30117 12.3592 6.30117 11.1994C6.30117 10.0396 7.24137 9.09941 8.40117 9.09941C9.56097 9.09941 10.5012 10.0396 10.5012 11.1994C10.5012 12.3592 9.56097 13.2994 8.40117 13.2994ZM8.40117 13.2994L8.38616 13.2993L10.6211 15.5342L12.601 13.5543L10.4874 11.4407M8.40117 13.2994L6.1662 15.5342L4.1863 13.5543L6.29989 11.4407M10.5012 4.19941H6.30117M11.9012 6.64941H4.90117"
                stroke="#334155"
                stroke-width="1.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Button>

          <button
            className="p-2 border border-[#CBD5E1] hover:bg-gray-100 hover:cursor-pointer flex items-center gap-1 text-sm bg-gray-50 text-gray-700 px-3 py-1.5 rounded-md h-11"
            onClick={() => setFieldContactModal(true)}
          >
            <User size={16} />
            <span>Field Contacts</span>
          </button>

          <button className="bg-[#E31837] text-white px-4 py-2 hover:cursor-pointer rounded-md text-sm font-medium h-11">
            ✓ Save Changes
          </button>
        </div>
      </div>

      <FieldContactModal
        visible={fieldContactModal}
        onHide={() => setFieldContactModal(false)}
      />

      <LeaseInformationModal
        visible={leaseInfoModal}
        onHide={() => setLeaseInfoModal(false)}
      />
    </div>
  );
}
