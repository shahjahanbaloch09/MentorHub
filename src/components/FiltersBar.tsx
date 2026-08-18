import React from 'react';
import { 
  Filter, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ChevronDown
} from 'lucide-react';
import { MentorCategory } from '../types';

interface FiltersBarProps {
  selectedCategory: MentorCategory | 'All';
  setSelectedCategory: (cat: MentorCategory | 'All') => void;
  availableThisWeekOnly: boolean;
  setAvailableThisWeekOnly: (val: boolean) => void;
  freeOnly: boolean;
  setFreeOnly: (val: boolean) => void;
  minExperience: number;
  setMinExperience: (exp: number) => void;
  sortBy: 'recommended' | 'rating' | 'reviews' | 'experience';
  setSortBy: (sort: 'recommended' | 'rating' | 'reviews' | 'experience') => void;
  totalResultsCount: number;
  onResetFilters: () => void;
}

export const CATEGORIES: (MentorCategory | 'All')[] = [
  'All',
  'Engineering & Tech',
  'Product & Management',
  'Data Science & AI',
  'Design & UX',
  'Leadership & Exec',
  'Marketing & Growth',
  'Finance & Strategy',
];

export const FiltersBar: React.FC<FiltersBarProps> = ({
  selectedCategory,
  setSelectedCategory,
  availableThisWeekOnly,
  setAvailableThisWeekOnly,
  freeOnly,
  setFreeOnly,
  minExperience,
  setMinExperience,
  sortBy,
  setSortBy,
  totalResultsCount,
  onResetFilters,
}) => {
  const isFiltered = selectedCategory !== 'All' || availableThisWeekOnly || freeOnly || minExperience > 0;

  return (
    <div className="bg-white border-b border-[#EDEDED] py-4 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Minimal Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`cat-pill-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-3.5 py-1.5 text-[10px] uppercase tracking-widest font-bold rounded-full transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-black text-white'
                    : 'bg-[#F5F5F5] text-[#666] hover:text-black hover:bg-[#EAEAEA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Secondary Filter & Sort Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EDEDED]">
          <div className="flex flex-wrap items-center gap-2">
            {/* Available This Week Toggle */}
            <button
              id="filter-available-week"
              onClick={() => setAvailableThisWeekOnly(!availableThisWeekOnly)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                availableThisWeekOnly
                  ? 'bg-black text-white'
                  : 'bg-[#F5F5F5] text-[#666] hover:bg-[#EAEAEA] hover:text-black'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Available This Week</span>
            </button>

            {/* Free / Volunteer Mentorship */}
            <button
              id="filter-free-only"
              onClick={() => setFreeOnly(!freeOnly)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                freeOnly
                  ? 'bg-black text-white'
                  : 'bg-[#F5F5F5] text-[#666] hover:bg-[#EAEAEA] hover:text-black'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Volunteer Mentors</span>
            </button>

            {/* Experience Level Dropdown */}
            <div className="relative inline-flex items-center">
              <select
                id="filter-min-exp"
                value={minExperience}
                onChange={(e) => setMinExperience(Number(e.target.value))}
                className="appearance-none bg-[#F5F5F5] text-[#1A1A1A] border-none rounded-lg pl-3 pr-7 py-1.5 text-xs font-bold uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
              >
                <option value={0}>All Experience</option>
                <option value={8}>8+ Yrs Exp</option>
                <option value={10}>10+ Yrs (Senior/Lead)</option>
                <option value={14}>14+ Yrs (Principal/Exec)</option>
              </select>
              <ChevronDown className="w-3 h-3 text-[#666] absolute right-2 pointer-events-none" />
            </div>

            {isFiltered && (
              <button
                onClick={onResetFilters}
                className="text-xs text-[#999] hover:text-black font-bold uppercase tracking-wider px-2 py-1 underline transition-colors cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Results count & Sort */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#999] uppercase tracking-wider font-bold">
              <strong className="text-black">{totalResultsCount}</strong> Mentors
            </span>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-[#999] uppercase tracking-wider font-bold hidden sm:inline">Sort:</span>
              <select
                id="sort-by-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#F5F5F5] text-[#1A1A1A] border-none rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviews</option>
                <option value="experience">Experience</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
