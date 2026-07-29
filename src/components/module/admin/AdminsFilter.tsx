"use client";

import RefreshButton from "@/components/shared/RefreshButton";
import SearchFilter from "@/components/shared/SearchFilter";
import ClearFiltersButton from "@/components/shared/Toast/ClearFiltersButton";





const AdminsFilter = () => {
  return (
    <div className="px-2  md:flex justify-start items-center md:gap-2 space-y-2 md:space-y-0">
      {/* Row 1: Search and Refresh */}
      <div className="flex items-center gap-3">
        <SearchFilter paramName="searchTerm" placeholder="Search admins..." />
        <RefreshButton />
      </div>

      {/* Row 2: Filter Controls */}
      <div className="flex items-center gap-3">
        {/* Email Filter */}
        <SearchFilter paramName="email" placeholder="Email" />

        {/* Contact Number Filter */}
        <SearchFilter paramName="contactNumber" placeholder="Contact" />

        <ClearFiltersButton />
      </div>
    </div>
  );
};

export default AdminsFilter;