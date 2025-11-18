import * as React from "react";
import { ChevronLeft, ChevronRight, Search, Image, User } from "lucide-react";

export function Navbar() {
  return (
    <div className="w-full border-b border-[0.5px] border-gray-200 bg-white px-6 py-3 flex items-center justify-between">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        {/* Back/Forward Arrows */}
        <div className="flex items-center gap-2">
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronLeft size={20} />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* ID + Status + Title */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold">4337</span>
            <span className="text-xs bg-orange-200 text-orange-800 px-2 py-0.5 rounded-md font-medium">
              Closed
            </span>
          </div>

          <span className="text-sm text-gray-600">Corporate Store</span>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3">
        <button className="p-2 border border-[#CBD5E1] rounded hover:cursor-pointer hover:bg-gray-100">
          <Search size={18} />
        </button>

        <button className="p-2 border border-[#CBD5E1] rounded hover:cursor-pointer hover:bg-gray-100">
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
        </button>

        <button className="p-2 border border-[#CBD5E1] hover:bg-gray-100 hover:cursor-pointer flex items-center gap-1 text-sm bg-gray-50 text-gray-700 px-3 py-1.5 rounded-md">
          <User size={16} />
          <span>RFC</span>
        </button>

        <button className="bg-rose-400 hover:bg-rose-500 text-white px-4 py-2 hover:cursor-pointer rounded-md text-sm font-medium">
          ✓ Save Changes
        </button>
      </div>
    </div>
  );
}
