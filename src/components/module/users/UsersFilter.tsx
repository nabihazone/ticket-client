"use client";

import SearchFilter from "@/components/shared/SearchFilter";

const UsersFilter = () => {
    return (
        <div className="px-2">
            <SearchFilter paramName="searchTerm" placeholder="Search users..." />
        </div>
    );
};

export default UsersFilter;
