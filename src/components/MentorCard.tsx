import React from 'react';
import { 
  Star, 
  MapPin, 
  Clock, 
  GraduationCap, 
  Award, 
  Briefcase, 
  Calendar, 
  Globe, 
  Linkedin, 
  Github, 
  Twitter, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Mentor } from '../types';

interface MentorCardProps {
  mentor: Mentor;
  onSelectMentor: (mentor: Mentor) => void;
  onBookMentor: (mentor: Mentor) => void;
}

export const MentorCard: React.FC<MentorCardProps> = ({
  mentor,
  onSelectMentor,
  onBookMentor,
}) => {
  const nextSlot = mentor.availability.find(slot => !slot.isBooked);
  const topEducation = mentor.education[0];
  const topCert = mentor.certifications[0];
  const currentExp = mentor.experience.find(e => e.isCurrent) || mentor.experience[0];

  return (
    <div 
      id={`mentor-card-${mentor.id}`}
      className="bg-white rounded-2xl border border-[#EDEDED] hover:border-black transition-all duration-200 flex flex-col justify-between overflow-hidden group shadow-xs hover:shadow-md"
    >
      {/* Card Content */}
      <div className="p-6 space-y-4">
        {/* Mentor Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="relative shrink-0">
              <img
                src={mentor.avatar}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-2xl object-cover border border-[#EDEDED]"
              />
              {mentor.featured && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  TOP
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 
                  onClick={() => onSelectMentor(mentor)}
                  className="font-bold text-base text-[#1A1A1A] hover:text-black transition-colors cursor-pointer"
                >
                  {mentor.name}
                </h3>
              </div>

              <p className="text-xs text-[#666] font-medium mt-0.5">
                {mentor.title}
              </p>

              <div className="mt-1 flex items-center gap-2">
                <span className="text-[11px] font-bold text-black bg-[#F5F5F5] px-2 py-0.5 rounded">
                  {mentor.company}
                </span>
                <span className="text-[10px] text-[#999] uppercase tracking-wider font-bold">
                  {mentor.yearsOfExperience} Yrs Exp
                </span>
              </div>
            </div>
          </div>

          {/* Rating / Rate */}
          <div className="text-right shrink-0">
            <div className="flex items-center justify-end gap-1 text-black font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-black text-black" />
              <span>{mentor.rating.toFixed(1)}</span>
              <span className="text-[#999] font-normal text-[11px]">({mentor.reviewCount})</span>
            </div>
            <div className="mt-1">
              {mentor.hourlyRate === 0 ? (
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] bg-[#F5F5F5] px-2 py-0.5 rounded">
                  Free
                </span>
              ) : (
                <span className="text-xs font-bold text-black">
                  ${mentor.hourlyRate}/hr
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bio Snippet */}
        <p className="text-xs text-[#555] line-clamp-2 leading-relaxed">
          {mentor.bio}
        </p>

        {/* Credentials Highlights */}
        <div className="bg-[#FAFAFA] rounded-xl p-3.5 space-y-2 text-xs border border-[#EDEDED]">
          {/* Experience */}
          <div className="flex items-center gap-2 text-[#444]">
            <Briefcase className="w-3.5 h-3.5 text-[#999] shrink-0" />
            <span className="truncate">
              <strong className="font-bold text-[#1A1A1A]">{currentExp.title}</strong> @ {currentExp.company}
            </span>
          </div>

          {/* Education */}
          {topEducation && (
            <div className="flex items-center gap-2 text-[#444]">
              <GraduationCap className="w-3.5 h-3.5 text-[#999] shrink-0" />
              <span className="truncate">
                <strong className="font-bold text-[#1A1A1A]">{topEducation.degree}</strong>, {topEducation.institution}
              </span>
            </div>
          )}

          {/* Certifications */}
          {topCert && (
            <div className="flex items-center gap-2 text-[#444]">
              <Award className="w-3.5 h-3.5 text-[#999] shrink-0" />
              <span className="truncate">
                <strong className="font-bold text-[#1A1A1A]">{topCert.name}</strong>
              </span>
            </div>
          )}
        </div>

        {/* Target Candidate Backgrounds */}
        <div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-1.5">
            Target Candidates
          </span>
          <div className="flex flex-wrap gap-1.5">
            {mentor.targetCandidates.slice(0, 3).map((target, idx) => (
              <span
                key={idx}
                className="text-[10px] uppercase tracking-wider font-bold bg-[#F5F5F5] text-[#666] px-2 py-0.5 rounded"
              >
                {target}
              </span>
            ))}
            {mentor.targetCandidates.length > 3 && (
              <span className="text-[10px] text-[#A0A0A0] font-bold self-center">
                +{mentor.targetCandidates.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Social Links & Location */}
        <div className="flex items-center justify-between pt-2 border-t border-[#EDEDED]">
          <div className="flex items-center gap-2 text-[#999]">
            {mentor.socialLinks.linkedin && (
              <a
                href={mentor.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-1 rounded hover:text-black transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            )}
            {mentor.socialLinks.github && (
              <a
                href={mentor.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-1 rounded hover:text-black transition-colors"
                title="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {mentor.socialLinks.twitter && (
              <a
                href={mentor.socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-1 rounded hover:text-black transition-colors"
                title="Twitter / X"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
            )}
            {mentor.socialLinks.website && (
              <a
                href={mentor.socialLinks.website}
                target="_blank"
                rel="noreferrer"
                className="p-1 rounded hover:text-black transition-colors"
                title="Website"
              >
                <Globe className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <span className="text-[10px] uppercase tracking-wider font-bold text-[#A0A0A0] flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#A0A0A0]" />
            {mentor.location.split('(')[0].trim()}
          </span>
        </div>
      </div>

      {/* Card Footer: Next Slot & Actions */}
      <div className="bg-[#FAFAFA] p-4 border-t border-[#EDEDED] space-y-3">
        {nextSlot ? (
          <div className="flex items-center justify-between text-xs">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] flex items-center gap-1">
              <Clock className="w-3 h-3 text-black" />
              <span>Next Slot</span>
            </span>
            <span className="text-xs font-bold text-[#1A1A1A]">
              {nextSlot.dayOfWeek.slice(0, 3)}, {nextSlot.date.slice(5)} @ {nextSlot.startTime}
            </span>
          </div>
        ) : (
          <div className="text-xs text-[#999] flex items-center gap-1 font-medium">
            <Calendar className="w-3 h-3" />
            <span>Check profile for open slots</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <button
            id={`btn-view-profile-${mentor.id}`}
            onClick={() => onSelectMentor(mentor)}
            className="w-full py-2 px-3 rounded-xl border border-[#EDEDED] hover:border-black bg-white text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Profile</span>
            <ChevronRight className="w-3 h-3" />
          </button>

          <button
            id={`btn-book-session-${mentor.id}`}
            onClick={() => onBookMentor(mentor)}
            className="w-full py-2 px-3 rounded-xl bg-black hover:bg-[#222] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <Calendar className="w-3 h-3" />
            <span>Book</span>
          </button>
        </div>
      </div>
    </div>
  );
};
