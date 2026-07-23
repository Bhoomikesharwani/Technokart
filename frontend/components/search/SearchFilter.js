import React from "react";
import { Filter, ChevronDown } from "lucide-react";

const SearchFilter = () => {
  return (
    <div className="flex flex-wrap items-center gap-4 mb-8">
      <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-orange-100 shadow-sm cursor-pointer hover:border-primary transition-colors">
        <Filter size={16} className="text-primary" />
        <span className="text-sm font-semibold text-text-primary">Filter By</span>
      </div>

      <FilterDropdown label="Category" options={['All', 'Laptops', 'Books', 'Calculators']} />
      <FilterDropdown label="Status" options={['Active', 'Booked', 'Completed', 'Overdue']} />
      <FilterDropdown label="Due Date" options={['Today', 'Next 7 Days', 'This Month']} />
      
      <div className="ml-auto hidden md:flex items-center gap-2 text-xs font-bold text-text-muted">
        <span>Sort by:</span>
        <button className="text-primary flex items-center gap-1">
          Recent Activity <ChevronDown size={14} />
        </button>
      </div>
    </div>
  );
};

const FilterDropdown = ({ label, options }) => (
  <div className="relative group">
    <button className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-orange-100 shadow-sm hover:border-primary transition-colors">
      <span className="text-xs text-text-secondary font-medium">{label}:</span>
      <span className="text-sm font-bold text-text-primary">{options[0]}</span>
      <ChevronDown size={14} className="text-text-muted group-hover:text-primary transition-colors" />
    </button>
  </div>
);

export default SearchFilter;
