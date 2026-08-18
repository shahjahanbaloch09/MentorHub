import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Search, 
  ArrowRight,
  ShieldCheck,
  Star,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { Mentor, MentorCategory, Booking, MentorshipOffering, TimeSlot } from './types';
import { INITIAL_MENTORS, INITIAL_BOOKINGS } from './data/mockMentors';
import { Navbar } from './components/Navbar';
import { FiltersBar } from './components/FiltersBar';
import { MentorCard } from './components/MentorCard';
import { MentorProfileModal } from './components/MentorProfileModal';
import { CandidateMatcherModal } from './components/CandidateMatcherModal';
import { BookingModal } from './components/BookingModal';
import { MyBookingsView } from './components/MyBookingsView';
import { VirtualSessionModal } from './components/VirtualSessionModal';
import { BecomeMentorModal } from './components/BecomeMentorModal';

export default function App() {
  // Local persistence for mentors and bookings
  const [mentors, setMentors] = useState<Mentor[]>(() => {
    const saved = localStorage.getItem('mentorconnect_mentors_v1');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_MENTORS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('mentorconnect_bookings_v1');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return INITIAL_BOOKINGS;
  });

  useEffect(() => {
    localStorage.setItem('mentorconnect_mentors_v1', JSON.stringify(mentors));
  }, [mentors]);

  useEffect(() => {
    localStorage.setItem('mentorconnect_bookings_v1', JSON.stringify(bookings));
  }, [bookings]);

  // Navigation & Modal States
  const [activeTab, setActiveTab] = useState<'browse' | 'matcher' | 'bookings'>('browse');
  const [selectedMentorForModal, setSelectedMentorForModal] = useState<Mentor | null>(null);
  const [bookingMentor, setBookingMentor] = useState<Mentor | null>(null);
  const [bookingOffering, setBookingOffering] = useState<MentorshipOffering | undefined>(undefined);
  const [bookingSlot, setBookingSlot] = useState<TimeSlot | undefined>(undefined);
  const [isMatcherOpen, setIsMatcherOpen] = useState(false);
  const [isBecomeMentorOpen, setIsBecomeMentorOpen] = useState(false);
  const [activeVideoBooking, setActiveVideoBooking] = useState<Booking | null>(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MentorCategory | 'All'>('All');
  const [availableThisWeekOnly, setAvailableThisWeekOnly] = useState(false);
  const [freeOnly, setFreeOnly] = useState(false);
  const [minExperience, setMinExperience] = useState(0);
  const [sortBy, setSortBy] = useState<'recommended' | 'rating' | 'reviews' | 'experience'>('recommended');

  // Filter & Search Logic
  const filteredMentors = useMemo(() => {
    return mentors.filter((mentor) => {
      // Category filter
      if (selectedCategory !== 'All' && mentor.category !== selectedCategory) {
        return false;
      }

      // Available this week
      if (availableThisWeekOnly && !mentor.availableThisWeek) {
        return false;
      }

      // Free / Volunteer
      if (freeOnly && mentor.hourlyRate > 0) {
        return false;
      }

      // Min Experience
      if (minExperience > 0 && mentor.yearsOfExperience < minExperience) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = mentor.name.toLowerCase().includes(q);
        const matchesTitle = mentor.title.toLowerCase().includes(q);
        const matchesCompany = mentor.company.toLowerCase().includes(q);
        const matchesSkills = mentor.skills.some(s => s.toLowerCase().includes(q));
        const matchesEdu = mentor.education.some(e => e.institution.toLowerCase().includes(q) || e.fieldOfStudy.toLowerCase().includes(q));
        const matchesTarget = mentor.targetCandidates.some(t => t.toLowerCase().includes(q));
        const matchesCerts = mentor.certifications.some(c => c.name.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q));

        if (!matchesName && !matchesTitle && !matchesCompany && !matchesSkills && !matchesEdu && !matchesTarget && !matchesCerts) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      if (sortBy === 'experience') return b.yearsOfExperience - a.yearsOfExperience;
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.rating - a.rating;
    });
  }, [mentors, selectedCategory, availableThisWeekOnly, freeOnly, minExperience, searchQuery, sortBy]);

  // Handlers
  const handleSelectMentor = (mentor: Mentor) => {
    setSelectedMentorForModal(mentor);
  };

  const handleStartBooking = (mentor: Mentor, offering?: MentorshipOffering, slot?: TimeSlot) => {
    setSelectedMentorForModal(null);
    setBookingMentor(mentor);
    setBookingOffering(offering);
    setBookingSlot(slot);
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]);

    setMentors(prev => prev.map(m => {
      if (m.id === newBooking.mentorId) {
        return {
          ...m,
          totalMenteesHelped: m.totalMenteesHelped + 1,
          availability: m.availability.map(slot => 
            (slot.date === newBooking.date && `${slot.startTime} - ${slot.endTime}` === newBooking.timeSlot)
              ? { ...slot, isBooked: true }
              : slot
          )
        };
      }
      return m;
    }));
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  const handleUpdateBookingNotes = (bookingId: string, notes: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, notes } : b));
  };

  const handleCompleteSession = (bookingId: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'completed' } : b));
  };

  const handleAddNewMentor = (newMentor: Mentor) => {
    setMentors([newMentor, ...mentors]);
    setActiveTab('browse');
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setAvailableThisWeekOnly(false);
    setFreeOnly(false);
    setMinExperience(0);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] flex flex-col font-sans selection:bg-black selection:text-white">
      {/* Global Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        bookingCount={bookings.filter(b => b.status === 'confirmed').length}
        onOpenBecomeMentor={() => setIsBecomeMentorOpen(true)}
        onOpenMatcher={() => setIsMatcherOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'browse' && (
          <div>
            {/* Clean Minimalist Hero Banner */}
            <div className="bg-white border-b border-[#EDEDED] py-12 sm:py-16 px-4 sm:px-8">
              <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
                <div className="max-w-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F5] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest">
                    <ShieldCheck className="w-3.5 h-3.5 text-black" />
                    <span>Verified Mentorship Platform</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A1A1A] leading-tight">
                    Connect with industry leaders for 1-on-1 career guidance.
                  </h1>

                  <p className="text-sm sm:text-base text-[#666] leading-relaxed max-w-xl">
                    Select vetted mentors based on your candidate background reference, target objectives, and real-time calendar availability.
                  </p>

                  {/* CTAs */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      id="hero-matchmaker-btn"
                      onClick={() => setIsMatcherOpen(true)}
                      className="px-6 py-3 bg-black hover:bg-[#222] text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Match by Candidate Reference</span>
                    </button>

                    <button
                      id="hero-become-mentor-btn"
                      onClick={() => setIsBecomeMentorOpen(true)}
                      className="px-6 py-3 rounded-xl border border-[#EDEDED] hover:border-black bg-white text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Join as a Mentor</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Minimalist Metrics Cards */}
                <div className="grid grid-cols-2 gap-3 w-full lg:w-auto shrink-0 max-w-md">
                  <div className="bg-[#FAFAFA] p-4 rounded-2xl border border-[#EDEDED] text-left space-y-1">
                    <div className="text-2xl font-bold text-[#1A1A1A] tracking-tight">100%</div>
                    <div className="text-[10px] uppercase tracking-wider font-bold text-[#A0A0A0]">Verified Profiles</div>
                    <div className="text-xs text-[#666]">Education & Career History</div>
                  </div>

                  <div className="bg-[#FAFAFA] p-4 rounded-2xl border border-[#EDEDED] text-left space-y-1">
                    <div className="text-2xl font-bold text-[#1A1A1A] tracking-tight">4.96★</div>
                    <div className="text-[10px] uppercase tracking-wider font-bold text-[#A0A0A0]">Average Rating</div>
                    <div className="text-xs text-[#666]">400+ Mentee Reviews</div>
                  </div>

                  <div className="bg-[#FAFAFA] p-4 rounded-2xl border border-[#EDEDED] text-left space-y-1">
                    <div className="text-2xl font-bold text-[#1A1A1A] tracking-tight">Live Slots</div>
                    <div className="text-[10px] uppercase tracking-wider font-bold text-[#A0A0A0]">Instant Booking</div>
                    <div className="text-xs text-[#666]">Automated Invites & Rooms</div>
                  </div>

                  <div className="bg-[#FAFAFA] p-4 rounded-2xl border border-[#EDEDED] text-left space-y-1">
                    <div className="text-2xl font-bold text-[#1A1A1A] tracking-tight">Free & Paid</div>
                    <div className="text-[10px] uppercase tracking-wider font-bold text-[#A0A0A0]">Accessibility</div>
                    <div className="text-xs text-[#666]">Volunteer Options Available</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Navigation Strip */}
            <FiltersBar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              availableThisWeekOnly={availableThisWeekOnly}
              setAvailableThisWeekOnly={setAvailableThisWeekOnly}
              freeOnly={freeOnly}
              setFreeOnly={setFreeOnly}
              minExperience={minExperience}
              setMinExperience={setMinExperience}
              sortBy={sortBy}
              setSortBy={setSortBy}
              totalResultsCount={filteredMentors.length}
              onResetFilters={handleResetFilters}
            />

            {/* Mentor Cards Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
              {filteredMentors.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#EDEDED] p-12 text-center max-w-md mx-auto space-y-4 shadow-xs">
                  <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] text-[#999] flex items-center justify-center mx-auto">
                    <Search className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1A1A1A]">No mentors match current filters</h3>
                    <p className="text-xs text-[#666] mt-1">
                      Try broadening your search keywords or resetting your availability and category filters.
                    </p>
                  </div>
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-black hover:bg-[#222] text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredMentors.map((mentor) => (
                    <MentorCard
                      key={mentor.id}
                      mentor={mentor}
                      onSelectMentor={handleSelectMentor}
                      onBookMentor={(m) => handleStartBooking(m)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Sessions Tab */}
        {activeTab === 'bookings' && (
          <MyBookingsView
            bookings={bookings}
            mentors={mentors}
            onOpenVideoRoom={(b) => setActiveVideoBooking(b)}
            onCancelBooking={handleCancelBooking}
            onUpdateBookingNotes={handleUpdateBookingNotes}
            onFindMentorsClick={() => setActiveTab('browse')}
            onSelectMentor={handleSelectMentor}
          />
        )}
      </main>

      {/* Modals */}
      {selectedMentorForModal && (
        <MentorProfileModal
          mentor={selectedMentorForModal}
          onClose={() => setSelectedMentorForModal(null)}
          onBookOffering={handleStartBooking}
        />
      )}

      {bookingMentor && (
        <BookingModal
          mentor={bookingMentor}
          initialOffering={bookingOffering}
          initialSlot={bookingSlot}
          onClose={() => setBookingMentor(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {isMatcherOpen && (
        <CandidateMatcherModal
          mentors={mentors}
          onClose={() => setIsMatcherOpen(false)}
          onSelectMentor={handleSelectMentor}
          onBookMentor={(m) => handleStartBooking(m)}
        />
      )}

      {isBecomeMentorOpen && (
        <BecomeMentorModal
          onClose={() => setIsBecomeMentorOpen(false)}
          onAddMentor={handleAddNewMentor}
        />
      )}

      {activeVideoBooking && (
        <VirtualSessionModal
          booking={activeVideoBooking}
          mentor={mentors.find(m => m.id === activeVideoBooking.mentorId)}
          onClose={() => setActiveVideoBooking(null)}
          onCompleteSession={handleCompleteSession}
        />
      )}

      {/* Global Minimalist Footer */}
      <footer className="bg-white border-t border-[#EDEDED] text-xs py-8 text-[#666]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-black text-white flex items-center justify-center font-black text-[10px]">
              M
            </div>
            <span className="text-black font-bold tracking-tight">MENTOR.</span>
            <span className="text-[#999] text-[11px]">© 2026. Verified professional mentorship.</span>
          </div>

          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#666]">
            <button onClick={() => setIsMatcherOpen(true)} className="hover:text-black transition-colors cursor-pointer">
              Smart Matcher
            </button>
            <button onClick={() => setIsBecomeMentorOpen(true)} className="hover:text-black transition-colors cursor-pointer">
              Become a Mentor
            </button>
            <button onClick={() => setActiveTab('bookings')} className="hover:text-black transition-colors cursor-pointer">
              My Sessions
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
