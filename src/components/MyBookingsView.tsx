import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  FileText, 
  CheckCircle2, 
  ExternalLink, 
  ChevronRight, 
  User, 
  Trash2, 
  Edit3, 
  Sparkles,
  Plus
} from 'lucide-react';
import { Booking, Mentor } from '../types';

interface MyBookingsViewProps {
  bookings: Booking[];
  mentors: Mentor[];
  onOpenVideoRoom: (booking: Booking) => void;
  onCancelBooking: (bookingId: string) => void;
  onUpdateBookingNotes: (bookingId: string, notes: string) => void;
  onFindMentorsClick: () => void;
  onSelectMentor: (mentor: Mentor) => void;
}

export const MyBookingsView: React.FC<MyBookingsViewProps> = ({
  bookings,
  mentors,
  onOpenVideoRoom,
  onCancelBooking,
  onUpdateBookingNotes,
  onFindMentorsClick,
  onSelectMentor,
}) => {
  const [editingNotesBookingId, setEditingNotesBookingId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState('');

  const handleStartEditNotes = (booking: Booking) => {
    setEditingNotesBookingId(booking.id);
    setTempNotes(booking.notes || '');
  };

  const handleSaveNotes = (bookingId: string) => {
    onUpdateBookingNotes(bookingId, tempNotes);
    setEditingNotesBookingId(null);
  };

  const upcomingBookings = bookings.filter((b) => b.status === 'confirmed');
  const pastBookings = bookings.filter((b) => b.status === 'completed');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8 animate-fadeIn">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EDEDED]">
        <div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">Dashboard</span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
            My Mentorship Sessions
          </h1>
          <p className="text-xs text-[#666] mt-0.5">
            Manage scheduled 1-on-1 calls, access meeting rooms, and prepare candidate reference notes.
          </p>
        </div>

        <button
          onClick={onFindMentorsClick}
          className="px-4 py-2 bg-black hover:bg-[#222] text-white rounded-lg text-xs font-bold uppercase tracking-wider shadow-xs flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Find Mentors</span>
        </button>
      </div>

      {bookings.length === 0 ? (
        /* Empty State */
        <div className="bg-white rounded-3xl border border-[#EDEDED] p-12 text-center max-w-md mx-auto space-y-4 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-[#F5F5F5] text-black flex items-center justify-center mx-auto">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A]">No scheduled sessions yet</h3>
            <p className="text-xs text-[#666] mt-1">
              Select an experienced mentor based on your background reference and schedule to get tailored guidance.
            </p>
          </div>
          <button
            onClick={onFindMentorsClick}
            className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
          >
            Explore Available Mentors
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* UPCOMING SESSIONS */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-black" />
              <h2 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A]">
                Upcoming Calls ({upcomingBookings.length})
              </h2>
            </div>

            {upcomingBookings.length === 0 ? (
              <p className="text-xs text-[#999] italic bg-[#FAFAFA] p-4 rounded-xl border border-[#EDEDED]">No active upcoming sessions.</p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {upcomingBookings.map((booking) => {
                  const mentor = mentors.find((m) => m.id === booking.mentorId);
                  return (
                    <div
                      key={booking.id}
                      className="bg-white rounded-2xl border border-[#EDEDED] hover:border-black transition-all p-6 space-y-4 flex flex-col justify-between shadow-xs"
                    >
                      {/* Top Mentor Row */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <img
                            src={booking.mentorAvatar}
                            alt={booking.mentorName}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-xl object-cover border border-[#EDEDED] shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 
                                onClick={() => mentor && onSelectMentor(mentor)}
                                className="font-bold text-sm text-[#1A1A1A] hover:text-black cursor-pointer"
                              >
                                {booking.mentorName}
                              </h3>
                              <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-black text-white">
                                Confirmed
                              </span>
                            </div>
                            <p className="text-xs font-medium text-[#666]">
                              {booking.mentorTitle} @ <span className="text-black font-bold">{booking.mentorCompany}</span>
                            </p>
                            <span className="text-xs text-[#999] block mt-0.5">
                              Offering: <strong>{booking.offeringTitle}</strong> ({booking.durationMinutes}m)
                            </span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-black">
                            {booking.price === 0 ? 'Free' : `$${booking.price}`}
                          </span>
                        </div>
                      </div>

                      {/* Scheduled Time Banner */}
                      <div className="bg-[#FAFAFA] rounded-xl p-3 border border-[#EDEDED] flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 text-[#1A1A1A] font-bold">
                          <Calendar className="w-3.5 h-3.5 text-black shrink-0" />
                          <span>{booking.date}</span>
                          <span className="text-[#DDD]">•</span>
                          <Clock className="w-3.5 h-3.5 text-black shrink-0" />
                          <span>{booking.timeSlot} ({booking.timezone})</span>
                        </div>

                        <span className="px-2 py-0.5 rounded bg-white text-black font-bold text-[10px] uppercase tracking-wider border border-[#EDEDED]">
                          In {booking.date.slice(5)}
                        </span>
                      </div>

                      {/* Candidate Reference & Prep Goals */}
                      <div className="bg-[#FAFAFA] rounded-xl p-3 text-xs space-y-1 border border-[#EDEDED]">
                        <div>
                          <strong className="text-[10px] uppercase tracking-wider font-bold text-[#A0A0A0] block">Candidate Reference:</strong>
                          <span className="text-[#444]">{booking.candidateReferenceRole}</span>
                        </div>
                        <div className="pt-1">
                          <strong className="text-[10px] uppercase tracking-wider font-bold text-[#A0A0A0] block">Discussion Objective:</strong>
                          <span className="text-[#444]">{booking.candidateGoals}</span>
                        </div>
                      </div>

                      {/* Interactive Prep Notes */}
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] flex items-center gap-1">
                            <FileText className="w-3 h-3 text-black" />
                            <span>Preparation Notes</span>
                          </span>
                          {editingNotesBookingId !== booking.id ? (
                            <button
                              onClick={() => handleStartEditNotes(booking)}
                              className="text-black hover:underline text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>{booking.notes ? 'Edit' : '+ Add Notes'}</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleSaveNotes(booking.id)}
                              className="text-black font-bold uppercase tracking-wider text-[10px] underline cursor-pointer"
                            >
                              Save Notes
                            </button>
                          )}
                        </div>

                        {editingNotesBookingId === booking.id ? (
                          <textarea
                            value={tempNotes}
                            onChange={(e) => setTempNotes(e.target.value)}
                            placeholder="Write your questions, bullet points, or architecture diagrams to review..."
                            rows={2}
                            className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs text-[#1A1A1A] outline-none focus:ring-1 focus:ring-black bg-[#FAFAFA]"
                          />
                        ) : booking.notes ? (
                          <p className="text-xs text-[#555] bg-[#FAFAFA] p-2.5 rounded-lg border border-[#EDEDED] italic">
                            "{booking.notes}"
                          </p>
                        ) : (
                          <p className="text-[11px] text-[#A0A0A0] italic">
                            No preparation notes added yet.
                          </p>
                        )}
                      </div>

                      {/* Action CTAs */}
                      <div className="pt-2 border-t border-[#EDEDED] flex items-center justify-between gap-2">
                        <button
                          onClick={() => onCancelBooking(booking.id)}
                          className="text-[#999] hover:text-black text-xs font-bold uppercase tracking-wider p-1.5 transition-colors flex items-center gap-1 cursor-pointer"
                          title="Cancel Session"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Cancel</span>
                        </button>

                        <div className="flex items-center gap-2">
                          {mentor && (
                            <button
                              onClick={() => onSelectMentor(mentor)}
                              className="px-3 py-2 rounded-xl border border-[#EDEDED] hover:border-black bg-white text-xs font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer"
                            >
                              Profile
                            </button>
                          )}

                          <button
                            id={`join-video-btn-${booking.id}`}
                            onClick={() => onOpenVideoRoom(booking)}
                            className="px-4 py-2 rounded-xl bg-black hover:bg-[#222] text-white text-xs font-bold uppercase tracking-wider shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Join Video Call</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* PAST COMPLETED SESSIONS */}
          {pastBookings.length > 0 && (
            <div className="pt-6 border-t border-[#EDEDED]">
              <h2 className="text-xs uppercase tracking-widest font-bold text-[#A0A0A0] mb-4">
                Completed Mentorship History ({pastBookings.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pastBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-4 rounded-xl border border-[#EDEDED] bg-[#FAFAFA] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={booking.mentorAvatar}
                        alt={booking.mentorName}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover grayscale"
                      />
                      <div>
                        <span className="font-bold text-xs text-[#1A1A1A]">{booking.mentorName}</span>
                        <span className="text-[11px] text-[#666] block">{booking.offeringTitle} • {booking.date}</span>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider text-black bg-white px-2 py-1 rounded border border-[#EDEDED]">
                      Completed
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
