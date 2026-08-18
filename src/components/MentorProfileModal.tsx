import React, { useState } from 'react';
import { 
  X, 
  Star, 
  MapPin, 
  Clock, 
  Globe, 
  Linkedin, 
  Github, 
  Twitter, 
  Calendar, 
  Briefcase, 
  GraduationCap, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink,
  MessageSquare,
  UserCheck,
  Check,
  Share2
} from 'lucide-react';
import { Mentor, TimeSlot, MentorshipOffering } from '../types';

interface MentorProfileModalProps {
  mentor: Mentor | null;
  onClose: () => void;
  onBookOffering: (mentor: Mentor, offering?: MentorshipOffering, slot?: TimeSlot) => void;
}

type TabType = 'overview' | 'experience' | 'education' | 'socials' | 'availability' | 'reviews';

export const MentorProfileModal: React.FC<MentorProfileModalProps> = ({
  mentor,
  onClose,
  onBookOffering,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [selectedOffering, setSelectedOffering] = useState<MentorshipOffering | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!mentor) return null;

  // Group availability by date
  const groupedAvailability: { [date: string]: TimeSlot[] } = {};
  mentor.availability.forEach((slot) => {
    if (!groupedAvailability[slot.date]) {
      groupedAvailability[slot.date] = [];
    }
    groupedAvailability[slot.date].push(slot);
  });

  const handleShareProfile = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleBookSelected = () => {
    onBookOffering(
      mentor,
      selectedOffering || mentor.offerings[0],
      selectedSlot || mentor.availability.find(s => !s.isBooked)
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        id="mentor-profile-modal-container"
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#EDEDED] overflow-hidden relative"
      >
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-white border-b border-[#EDEDED] relative shrink-0">
          <button
            id="close-profile-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#F5F5F5] text-[#999] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pr-8">
            <div className="flex items-start sm:items-center gap-6">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-[#DDD]"
              />

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
                    {mentor.name}
                  </h2>
                  <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-black text-white">
                    Verified
                  </span>
                </div>

                <p className="text-sm text-[#666] font-medium">
                  {mentor.title} @ <strong className="text-black">{mentor.company}</strong>
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#999] pt-1 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {mentor.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {mentor.timezone}
                  </span>
                  <span className="flex items-center gap-1 text-black font-bold">
                    <Star className="w-3.5 h-3.5 fill-black text-black" />
                    {mentor.rating} ({mentor.reviewCount})
                  </span>
                  <span className="text-black font-bold">
                    {mentor.totalMenteesHelped}+ Mentees
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action & Rate */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-4 sm:pt-0 border-t sm:border-t-0 border-[#EDEDED]">
              <div className="text-left sm:text-right">
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">Rate</span>
                <span className="text-2xl font-bold text-black tracking-tight">
                  {mentor.hourlyRate === 0 ? 'Free' : `$${mentor.hourlyRate}/hr`}
                </span>
              </div>

              <button
                onClick={handleShareProfile}
                className="px-3 py-1.5 rounded-lg border border-[#EDEDED] hover:border-black text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors flex items-center gap-1.5"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#FAFAFA] border-b border-[#EDEDED] px-8 flex gap-4 overflow-x-auto scrollbar-none shrink-0">
          {[
            { id: 'overview', label: 'Background' },
            { id: 'experience', label: `Work Experience (${mentor.experience.length})` },
            { id: 'education', label: `Education & Certs (${mentor.education.length + mentor.certifications.length})` },
            { id: 'socials', label: 'Profiles & Links' },
            { id: 'availability', label: `Availability (${mentor.availability.filter(s => !s.isBooked).length})` },
            { id: 'reviews', label: `Reviews (${mentor.reviews.length})` },
          ].map((tab) => {
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`py-3.5 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all border-b-2 cursor-pointer ${
                  isTabActive
                    ? 'border-black text-black'
                    : 'border-transparent text-[#999] hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] mb-3">
                  Background Story
                </h4>
                <p className="text-sm leading-relaxed text-[#444] bg-[#F9F9F9] p-5 rounded-2xl border border-[#EDEDED] whitespace-pre-line">
                  {mentor.aboutStory}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] mb-3">
                  Target Candidate Profiles
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mentor.targetCandidates.map((target, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFAFA] border border-[#EDEDED] text-xs font-bold text-[#1A1A1A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                      <span>{target}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] mb-3">
                  Domain Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {mentor.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-[#F5F5F5] text-[#1A1A1A] rounded-lg text-xs font-bold uppercase tracking-wider">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#EDEDED] flex items-center gap-2 text-xs text-[#666]">
                <Globe className="w-4 h-4 text-[#999]" />
                <span className="font-bold text-black uppercase tracking-wider text-[10px]">Languages:</span>
                <span>{mentor.languages.join(', ')}</span>
              </div>
            </div>
          )}

          {/* TAB 2: WORK EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-6 animate-fadeIn">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                Work Experience ({mentor.yearsOfExperience} Years Total)
              </h4>

              <div className="space-y-4">
                {mentor.experience.map((exp) => (
                  <div key={exp.id} className="p-5 rounded-2xl bg-[#FAFAFA] border border-[#EDEDED] space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div>
                        <h5 className="font-bold text-sm text-[#1A1A1A]">
                          {exp.title}
                        </h5>
                        <p className="text-xs text-[#666]">
                          {exp.company} • {exp.location}
                        </p>
                      </div>

                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#999]">
                        {exp.startDate} — {exp.endDate}
                      </span>
                    </div>

                    <p className="text-xs text-[#444] leading-relaxed pt-1">
                      {exp.description}
                    </p>

                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="space-y-1 pt-2">
                        {exp.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#666]">
                            <span className="w-1 h-1 rounded-full bg-[#999] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.technologies.map((t, idx) => (
                          <span key={idx} className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-[#EDEDED] text-[#666]">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EDUCATION & CERTIFICATIONS */}
          {activeTab === 'education' && (
            <div className="space-y-8 animate-fadeIn">
              {/* Education */}
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                  Education & Academic Degrees
                </h4>

                <div className="space-y-3">
                  {mentor.education.map((edu) => (
                    <div key={edu.id} className="p-4 rounded-xl bg-[#FAFAFA] border border-[#EDEDED] flex justify-between items-start">
                      <div>
                        <h5 className="font-bold text-sm text-[#1A1A1A]">
                          {edu.degree} in {edu.fieldOfStudy}
                        </h5>
                        <p className="text-xs text-[#666] mt-0.5">
                          {edu.institution} {edu.location && `(${edu.location})`}
                        </p>
                        {edu.honors && (
                          <p className="text-[11px] font-bold text-black mt-1">
                            {edu.honors}
                          </p>
                        )}
                      </div>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#999]">
                        {edu.yearStart} — {edu.yearEnd}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-4 pt-4 border-t border-[#EDEDED]">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                  Verified Certifications
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mentor.certifications.map((cert) => (
                    <div key={cert.id} className="p-4 rounded-xl bg-white border border-[#EDEDED] space-y-2">
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] uppercase tracking-widest font-bold bg-black text-white px-2 py-0.5 rounded">
                          Verified
                        </span>
                        <span className="text-[10px] text-[#999] font-bold uppercase tracking-wider">
                          {cert.issueDate}
                        </span>
                      </div>

                      <div>
                        <h5 className="font-bold text-sm text-[#1A1A1A]">{cert.name}</h5>
                        <p className="text-xs text-[#666]">{cert.issuer}</p>
                      </div>

                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-black hover:underline pt-1"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SOCIALS */}
          {activeTab === 'socials' && (
            <div className="space-y-6 animate-fadeIn">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                Professional Accounts & Portfolios
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mentor.socialLinks.linkedin && (
                  <a
                    href={mentor.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border border-[#EDEDED] hover:border-black bg-white transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="w-5 h-5 text-black" />
                      <div>
                        <span className="font-bold text-sm text-[#1A1A1A]">LinkedIn</span>
                        <span className="text-xs text-[#999] block truncate max-w-[200px]">{mentor.socialLinks.linkedin}</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#999] group-hover:text-black" />
                  </a>
                )}

                {mentor.socialLinks.github && (
                  <a
                    href={mentor.socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border border-[#EDEDED] hover:border-black bg-white transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="w-5 h-5 text-black" />
                      <div>
                        <span className="font-bold text-sm text-[#1A1A1A]">GitHub</span>
                        <span className="text-xs text-[#999] block truncate max-w-[200px]">{mentor.socialLinks.github}</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#999] group-hover:text-black" />
                  </a>
                )}

                {mentor.socialLinks.twitter && (
                  <a
                    href={mentor.socialLinks.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border border-[#EDEDED] hover:border-black bg-white transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Twitter className="w-5 h-5 text-black" />
                      <div>
                        <span className="font-bold text-sm text-[#1A1A1A]">Twitter / X</span>
                        <span className="text-xs text-[#999] block truncate max-w-[200px]">{mentor.socialLinks.twitter}</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#999] group-hover:text-black" />
                  </a>
                )}

                {mentor.socialLinks.website && (
                  <a
                    href={mentor.socialLinks.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl border border-[#EDEDED] hover:border-black bg-white transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-black" />
                      <div>
                        <span className="font-bold text-sm text-[#1A1A1A]">Website</span>
                        <span className="text-xs text-[#999] block truncate max-w-[200px]">{mentor.socialLinks.website}</span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#999] group-hover:text-black" />
                  </a>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: AVAILABILITY */}
          {activeTab === 'availability' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] mb-3">
                  1. Select Mentorship Offering
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mentor.offerings.map((offering) => {
                    const isSelected = selectedOffering?.id === offering.id || (!selectedOffering && offering.id === mentor.offerings[0].id);
                    return (
                      <div
                        key={offering.id}
                        onClick={() => setSelectedOffering(offering)}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'border-black bg-black text-white'
                            : 'border-[#EDEDED] hover:border-black bg-white text-[#1A1A1A]'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <h5 className="font-bold text-sm">{offering.title}</h5>
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${isSelected ? 'bg-white/20 text-white' : 'bg-[#F5F5F5] text-[#666]'}`}>
                            {offering.durationMinutes}m
                          </span>
                        </div>
                        <p className={`text-xs mt-1.5 line-clamp-2 ${isSelected ? 'text-slate-300' : 'text-[#666]'}`}>
                          {offering.description}
                        </p>
                        <div className="mt-3 text-xs font-bold">
                          {offering.price === 0 ? 'Free' : `$${offering.price}`}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. Choose Open Time Slot */}
              <div className="pt-4 border-t border-[#EDEDED]">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] mb-3">
                  2. Select Available Slot ({mentor.timezone})
                </h4>

                <div className="space-y-3">
                  {Object.entries(groupedAvailability).map(([date, slots]) => (
                    <div key={date} className="p-4 rounded-xl bg-[#FAFAFA] border border-[#EDEDED]">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-2">
                        {slots[0].dayOfWeek}, {date}
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {slots.map((slot) => {
                          const isSelected = selectedSlot?.id === slot.id;
                          return (
                            <button
                              key={slot.id}
                              disabled={slot.isBooked}
                              onClick={() => setSelectedSlot(slot)}
                              className={`p-2.5 rounded-lg border text-center transition-all cursor-pointer ${
                                slot.isBooked
                                  ? 'border-[#EDEDED] bg-[#F5F5F5] text-[#BBB] cursor-not-allowed line-through'
                                  : isSelected
                                  ? 'border-black bg-black text-white'
                                  : 'border-[#EDEDED] bg-white hover:border-black text-[#1A1A1A]'
                              }`}
                            >
                              <p className="text-[10px] uppercase tracking-wider font-bold">{slot.startTime}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-4 animate-fadeIn">
              <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                Mentee Testimonials ({mentor.rating} / 5.0)
              </h4>

              <div className="space-y-3">
                {mentor.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl bg-[#FAFAFA] border border-[#EDEDED] space-y-1.5">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-xs text-black">{rev.candidateName}</span>
                        <span className="text-[11px] text-[#666] block">{rev.candidateRole}</span>
                      </div>
                      <span className="text-[10px] text-[#999] uppercase tracking-wider font-bold">{rev.date}</span>
                    </div>
                    <p className="text-xs text-[#444] italic">"{rev.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-white border-t border-[#EDEDED] flex items-center justify-between gap-4 shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-[#EDEDED] hover:border-black text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors cursor-pointer"
          >
            Close
          </button>

          <button
            id="modal-book-now-btn"
            onClick={handleBookSelected}
            className="px-8 py-3 bg-black hover:bg-[#222] text-white rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-black/10 transition-all cursor-pointer flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Request Mentorship</span>
          </button>
        </div>
      </div>
    </div>
  );
};
