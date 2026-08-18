import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  FileText, 
  CheckCircle2, 
  DollarSign, 
  Download, 
  ArrowRight,
  ShieldCheck,
  Video
} from 'lucide-react';
import { Mentor, MentorshipOffering, TimeSlot, Booking } from '../types';

interface BookingModalProps {
  mentor: Mentor;
  initialOffering?: MentorshipOffering;
  initialSlot?: TimeSlot;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  mentor,
  initialOffering,
  initialSlot,
  onClose,
  onConfirmBooking,
}) => {
  const [selectedOffering, setSelectedOffering] = useState<MentorshipOffering>(
    initialOffering || mentor.offerings[0]
  );
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | undefined>(
    initialSlot || mentor.availability.find((s) => !s.isBooked)
  );

  // Candidate Details & Reference
  const [candidateName, setCandidateName] = useState('Alex Rivera');
  const [candidateEmail, setCandidateEmail] = useState('alex.rivera@example.com');
  const [candidateReferenceRole, setCandidateReferenceRole] = useState('Senior Software Engineer');
  const [candidateCompany, setCandidateCompany] = useState('Growth Tech Co');
  const [candidateGoals, setCandidateGoals] = useState('Career advice on transitioning from Senior to Staff Engineer');
  const [notes, setNotes] = useState('');

  // Flow State
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      mentorId: mentor.id,
      mentorName: mentor.name,
      mentorTitle: mentor.title,
      mentorCompany: mentor.company,
      mentorAvatar: mentor.avatar,
      offeringTitle: selectedOffering.title,
      durationMinutes: selectedOffering.durationMinutes,
      date: selectedSlot.date,
      timeSlot: `${selectedSlot.startTime} - ${selectedSlot.endTime}`,
      timezone: selectedSlot.timezone || mentor.timezone,
      price: selectedOffering.price,
      candidateName,
      candidateEmail,
      candidateReferenceRole: `${candidateReferenceRole} @ ${candidateCompany}`,
      candidateGoals,
      candidateQuestions: candidateGoals,
      notes,
      meetingLink: `https://meet.mentorconnect.app/room-${Date.now().toString().slice(-6)}`,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setConfirmedBooking(newBooking);
    setIsSuccess(true);
    onConfirmBooking(newBooking);
  };

  const handleDownloadCalendar = () => {
    if (!confirmedBooking) return;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//MentorConnect//Mentorship Session//EN
BEGIN:VEVENT
SUMMARY:Mentorship Session with ${confirmedBooking.mentorName} (${confirmedBooking.offeringTitle})
DESCRIPTION:Candidate Reference: ${confirmedBooking.candidateReferenceRole}\\nGoals: ${confirmedBooking.candidateGoals}\\nMeeting Link: ${confirmedBooking.meetingLink}
LOCATION:${confirmedBooking.meetingLink}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `mentorship-${confirmedBooking.mentorName.replace(/\s+/g, '-').toLowerCase()}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        id="booking-modal-container"
        className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#EDEDED] overflow-hidden relative"
      >
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#EDEDED] relative shrink-0">
          <button
            id="close-booking-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#F5F5F5] text-[#999] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3.5 pr-8">
            <img
              src={mentor.avatar}
              alt={mentor.name}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover border border-[#EDEDED]"
            />
            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">Schedule Session</span>
              <h2 className="text-lg font-bold text-[#1A1A1A]">
                {mentor.name}
              </h2>
              <p className="text-xs text-[#666]">
                {mentor.title} @ <strong className="text-black">{mentor.company}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {!isSuccess ? (
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              {/* Offering Selection */}
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] mb-2">
                  1. Select Mentorship Offering
                </label>
                <div className="space-y-2">
                  {mentor.offerings.map((offering) => {
                    const isSelected = selectedOffering.id === offering.id;
                    return (
                      <div
                        key={offering.id}
                        onClick={() => setSelectedOffering(offering)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? 'border-black bg-black text-white'
                            : 'border-[#EDEDED] hover:border-black bg-[#FAFAFA] text-[#1A1A1A]'
                        }`}
                      >
                        <div>
                          <span className="font-bold text-xs">{offering.title}</span>
                          <span className={`text-[11px] block mt-0.5 ${isSelected ? 'text-slate-300' : 'text-[#666]'}`}>
                            {offering.durationMinutes} min • {offering.description}
                          </span>
                        </div>
                        <span className="text-xs font-bold shrink-0 ml-3">
                          {offering.price === 0 ? 'Free' : `$${offering.price}`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Selection */}
              <div>
                <label className="block text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] mb-2">
                  2. Select Open Time Slot ({mentor.timezone})
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {mentor.availability.map((slot) => {
                    const isSelected = selectedSlot?.id === slot.id;
                    return (
                      <button
                        type="button"
                        key={slot.id}
                        disabled={slot.isBooked}
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          slot.isBooked
                            ? 'border-[#EDEDED] bg-[#F5F5F5] text-[#BBB] cursor-not-allowed line-through'
                            : isSelected
                            ? 'border-black bg-black text-white'
                            : 'border-[#EDEDED] bg-[#FAFAFA] hover:border-black text-[#1A1A1A]'
                        }`}
                      >
                        <div className="text-[10px] uppercase tracking-wider font-bold">
                          {slot.dayOfWeek.slice(0, 3)}, {slot.date}
                        </div>
                        <div className="text-xs font-bold mt-0.5">
                          {slot.startTime} - {slot.endTime}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Candidate Reference Info */}
              <div className="pt-2 border-t border-[#EDEDED] space-y-3">
                <label className="block text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                  3. Your Candidate Reference & Discussion Goals
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={candidateEmail}
                      onChange={(e) => setCandidateEmail(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Current Role / Background</label>
                    <input
                      type="text"
                      required
                      value={candidateReferenceRole}
                      onChange={(e) => setCandidateReferenceRole(e.target.value)}
                      placeholder="e.g. Senior Software Engineer"
                      className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Current Organization</label>
                    <input
                      type="text"
                      required
                      value={candidateCompany}
                      onChange={(e) => setCandidateCompany(e.target.value)}
                      placeholder="e.g. Tech Startup / Google"
                      className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">What would you like to achieve in this session?</label>
                  <textarea
                    rows={2}
                    required
                    value={candidateGoals}
                    onChange={(e) => setCandidateGoals(e.target.value)}
                    placeholder="Specific questions, topics, architecture, or promotion strategies to cover..."
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-3 border-t border-[#EDEDED] flex items-center justify-between">
                <div className="text-xs">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">Total Fee</span>
                  <span className="text-base font-bold text-[#1A1A1A]">
                    {selectedOffering.price === 0 ? 'Free (Volunteer)' : `$${selectedOffering.price}`}
                  </span>
                </div>

                <button
                  id="submit-confirm-booking-btn"
                  type="submit"
                  disabled={!selectedSlot}
                  className="px-8 py-3 bg-black hover:bg-[#222] disabled:opacity-50 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Confirm Mentorship Call</span>
                </button>
              </div>
            </form>
          ) : (
            /* SUCCESS CONFIRMATION */
            <div className="text-center py-6 space-y-6 animate-fadeIn">
              <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">Session Booked</span>
                <h3 className="text-2xl font-bold text-[#1A1A1A] mt-1">
                  You're all set with {confirmedBooking?.mentorName}!
                </h3>
                <p className="text-xs text-[#666] mt-1">
                  A calendar invite and virtual room link have been prepared for you.
                </p>
              </div>

              {/* Receipt Summary Card */}
              <div className="bg-[#FAFAFA] rounded-2xl p-5 text-left border border-[#EDEDED] space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#EDEDED]">
                  <span className="text-xs font-bold text-[#1A1A1A]">{confirmedBooking?.offeringTitle}</span>
                  <span className="text-xs font-bold text-black">
                    {confirmedBooking?.price === 0 ? 'Free' : `$${confirmedBooking?.price}`}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">Date</span>
                    <span className="font-bold text-[#1A1A1A]">{confirmedBooking?.date}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">Time ({confirmedBooking?.timezone})</span>
                    <span className="font-bold text-[#1A1A1A]">{confirmedBooking?.timeSlot}</span>
                  </div>
                </div>

                <div className="text-xs pt-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">Candidate Reference</span>
                  <span className="text-[#444]">{confirmedBooking?.candidateReferenceRole}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  onClick={handleDownloadCalendar}
                  className="px-5 py-2.5 rounded-xl border border-[#EDEDED] hover:border-black text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download .ICS Calendar</span>
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                >
                  View in My Sessions
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
