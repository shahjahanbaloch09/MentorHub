import React from 'react';
import { 
  Users, 
  Sparkles, 
  Calendar, 
  UserPlus, 
  Search, 
  Compass, 
  ArrowUpRight
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'browse' | 'matcher' | 'bookings';
  setActiveTab: (tab: 'browse' | 'matcher' | 'bookings') => void;
  bookingCount: number;
  onOpenBecomeMentor: () => void;
  onOpenMatcher: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  bookingCount,
  onOpenBecomeMentor,
  onOpenMatcher,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#EDEDED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between h-16 gap-6">
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setActiveTab('browse')}
              className="flex items-center gap-2 text-left group focus:outline-none"
            >
              <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white">
                <span className="text-xs font-black tracking-tighter">M.</span>
              </div>
              <span className="text-xl font-bold tracking-tighter text-[#1A1A1A]">
                MENTOR<span className="text-[#999]">.</span>
              </span>
            </button>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#666]">
              <button
                id="nav-browse-btn"
                onClick={() => setActiveTab('browse')}
                className={`transition-colors text-xs uppercase tracking-widest font-bold py-1 ${
                  activeTab === 'browse'
                    ? 'text-black border-b-2 border-black'
                    : 'text-[#666] hover:text-black'
                }`}
              >
                Find Mentors
              </button>

              <button
                id="nav-matcher-btn"
                onClick={onOpenMatcher}
                className="transition-colors text-xs uppercase tracking-widest font-bold py-1 text-[#666] hover:text-black flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>Smart Match</span>
              </button>

              <button
                id="nav-bookings-btn"
                onClick={() => setActiveTab('bookings')}
                className={`transition-colors text-xs uppercase tracking-widest font-bold py-1 flex items-center gap-1.5 ${
                  activeTab === 'bookings'
                    ? 'text-black border-b-2 border-black'
                    : 'text-[#666] hover:text-black'
                }`}
              >
                <span>My Sessions</span>
                {bookingCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-black text-white text-[10px] font-bold">
                    {bookingCount}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {/* Quick Search */}
          <div className="hidden lg:flex flex-1 max-w-sm mx-2">
            <div className="relative w-full">
              <Search className="w-3.5 h-3.5 text-[#A0A0A0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by skill, name or company..."
                className="w-full pl-9 pr-4 py-1.5 bg-[#F5F5F5] border border-transparent focus:border-[#DDD] rounded-lg text-xs text-[#1A1A1A] placeholder-[#A0A0A0] focus:outline-none focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#888] hover:text-black bg-[#E5E5E5] rounded-full w-4 h-4 flex items-center justify-center"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* User / Become Mentor Action */}
          <div className="flex items-center gap-3">
            <button
              id="become-mentor-header-btn"
              onClick={onOpenBecomeMentor}
              className="px-4 py-2 bg-black hover:bg-[#222] text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
            >
              Become a Mentor
            </button>

            <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-[#EDEDED]">
              <div className="h-8 w-8 rounded-full bg-[#F0F0F0] border border-[#DDD] flex items-center justify-center text-xs font-bold text-[#1A1A1A]">
                AR
              </div>
              <span className="text-xs font-medium text-[#1A1A1A]">Alex Rivera</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
