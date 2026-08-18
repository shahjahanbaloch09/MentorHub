import React, { useState } from 'react';
import { 
  X, 
  UserCheck, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Mentor, MentorCategory, Education, WorkExperience, Certification } from '../types';
import { CATEGORIES } from './FiltersBar';

interface BecomeMentorModalProps {
  onClose: () => void;
  onAddMentor: (newMentor: Mentor) => void;
}

export const BecomeMentorModal: React.FC<BecomeMentorModalProps> = ({
  onClose,
  onAddMentor,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [avatar, setAvatar] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400');
  const [category, setCategory] = useState<MentorCategory>('Engineering & Tech');
  const [location, setLocation] = useState('San Francisco, CA');
  const [timezone, setTimezone] = useState('PST (UTC-8)');
  const [bio, setBio] = useState('');
  const [aboutStory, setAboutStory] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState(8);
  const [hourlyRate, setHourlyRate] = useState(0);
  const [skillsStr, setSkillsStr] = useState('System Design, Python, Career Mentorship');
  const [targetCandidatesStr, setTargetCandidatesStr] = useState('Junior to Senior Engineers, FAANG candidates');

  // Education list
  const [educationList, setEducationList] = useState<Education[]>([
    {
      id: 'edu-new-1',
      degree: 'Master of Science (M.S.)',
      fieldOfStudy: 'Computer Science',
      institution: 'University of Washington',
      yearStart: 2014,
      yearEnd: 2016,
      honors: 'Dean’s List',
    },
  ]);

  // Experience list
  const [experienceList, setExperienceList] = useState<WorkExperience[]>([
    {
      id: 'exp-new-1',
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      location: 'Remote',
      startDate: '2020',
      endDate: 'Present',
      isCurrent: true,
      description: 'Leading backend infrastructure and distributed message broker pipelines.',
      highlights: ['Mentored 4 junior engineers to promotions.'],
    },
  ]);

  // Certifications list
  const [certificationsList, setCertificationsList] = useState<Certification[]>([
    {
      id: 'cert-new-1',
      name: 'AWS Certified Solutions Architect – Professional',
      issuer: 'Amazon Web Services',
      issueDate: '2023',
      verified: true,
    },
  ]);

  // Social Links
  const [linkedin, setLinkedin] = useState('https://linkedin.com/in/my-profile');
  const [github, setGithub] = useState('https://github.com/my-profile');
  const [twitter, setTwitter] = useState('https://x.com/my-handle');
  const [website, setWebsite] = useState('https://mywebsite.dev');

  const handleAddEducation = () => {
    setEducationList([
      ...educationList,
      {
        id: `edu-new-${Date.now()}`,
        degree: 'Bachelor of Science (B.S.)',
        fieldOfStudy: 'Information Systems',
        institution: 'State University',
        yearStart: 2010,
        yearEnd: 2014,
      },
    ]);
  };

  const handleAddExperience = () => {
    setExperienceList([
      ...experienceList,
      {
        id: `exp-new-${Date.now()}`,
        title: 'Software Engineer',
        company: 'Previous Startup',
        location: 'Hybrid',
        startDate: '2016',
        endDate: '2020',
        isCurrent: false,
        description: 'Built scalable web services and REST APIs.',
        highlights: [],
      },
    ]);
  };

  const handleAddCertification = () => {
    setCertificationsList([
      ...certificationsList,
      {
        id: `cert-new-${Date.now()}`,
        name: 'Professional Scrum Master (PSM I)',
        issuer: 'Scrum.org',
        issueDate: '2024',
        verified: true,
      },
    ]);
  };

  const handleSubmitMentor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !title || !company) return;

    const newMentor: Mentor = {
      id: `mentor-${Date.now()}`,
      name,
      title,
      company,
      avatar: avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400',
      location,
      timezone,
      category,
      bio: bio || `${yearsOfExperience}+ years in ${category}. Dedicated to mentoring ambitious candidates.`,
      aboutStory: aboutStory || `I have spent ${yearsOfExperience} years building and leading projects in tech. Looking forward to mentoring the next wave of talent!`,
      yearsOfExperience,
      rating: 5.0,
      reviewCount: 0,
      totalMenteesHelped: 0,
      hourlyRate,
      languages: ['English'],
      skills: skillsStr.split(',').map(s => s.trim()).filter(Boolean),
      targetCandidates: targetCandidatesStr.split(',').map(s => s.trim()).filter(Boolean),
      education: educationList,
      experience: experienceList,
      certifications: certificationsList,
      socialLinks: {
        linkedin,
        github,
        twitter,
        website,
      },
      offerings: [
        {
          id: `off-${Date.now()}-1`,
          title: 'Career Strategy & 1-on-1 Guidance',
          durationMinutes: 45,
          description: 'Comprehensive 1-on-1 session covering career path, resume, or technical questions.',
          price: hourlyRate,
          iconName: 'Compass',
        },
      ],
      availability: [
        { id: `av-${Date.now()}-1`, date: '2026-08-20', dayOfWeek: 'Thursday', startTime: '10:00 AM', endTime: '10:45 AM', isBooked: false, timezone: 'PST' },
        { id: `av-${Date.now()}-2`, date: '2026-08-22', dayOfWeek: 'Saturday', startTime: '02:00 PM', endTime: '02:45 PM', isBooked: false, timezone: 'PST' },
      ],
      reviews: [],
      featured: false,
      availableThisWeek: true,
    };

    onAddMentor(newMentor);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        id="become-mentor-modal-container"
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#EDEDED] overflow-hidden relative"
      >
        {/* Modal Header */}
        <div className="p-6 bg-white border-b border-[#EDEDED] relative shrink-0">
          <button
            id="close-become-mentor-btn"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#F5F5F5] text-[#999] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white font-bold text-xs">
              M.
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#1A1A1A] tracking-tight">
                Create Mentor Profile
              </h2>
              <p className="text-xs text-[#666]">
                Share your background, education, experience, certifications, and availability.
              </p>
            </div>
          </div>

          {/* Stepper */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#EDEDED] text-xs">
            {[
              { s: 1, label: 'Profile' },
              { s: 2, label: 'Education' },
              { s: 3, label: 'Experience' },
              { s: 4, label: 'Certifications' },
            ].map((st) => (
              <div key={st.s} className="flex-1 flex items-center gap-1.5">
                <span className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                  step === st.s ? 'bg-black text-white' : step > st.s ? 'bg-black text-white' : 'bg-[#F5F5F5] text-[#999]'
                }`}>
                  {step > st.s ? '✓' : st.s}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#666] hidden sm:inline">{st.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: Basic Info & Bio */}
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">
                Personal Background & Mentorship Domain
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jordan Miller"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Current Job Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senior Staff Engineer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Current Company</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apple / Stripe / Startup"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Category Domain</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as MentorCategory)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  >
                    {CATEGORIES.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Years Experience</label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={yearsOfExperience}
                    onChange={(e) => setYearsOfExperience(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Hourly Rate ($ / 0 for free)</label>
                  <input
                    type="number"
                    min={0}
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Headline Bio (Short summary)</label>
                <input
                  type="text"
                  placeholder="e.g. 8+ years building high-load APIs. Passionate about helping mid-level engineers level up."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Background Story</label>
                <textarea
                  rows={3}
                  placeholder="Share your personal career path, career transitions, and mentoring philosophy..."
                  value={aboutStory}
                  onChange={(e) => setAboutStory(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Core Skills (comma separated)</label>
                  <input
                    type="text"
                    value={skillsStr}
                    onChange={(e) => setSkillsStr(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Target Candidates (comma separated)</label>
                  <input
                    type="text"
                    value={targetCandidatesStr}
                    onChange={(e) => setTargetCandidatesStr(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Education</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Education */}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                  Academic Background & Degrees
                </span>
                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="text-xs text-black font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Degree</span>
                </button>
              </div>

              <div className="space-y-3">
                {educationList.map((edu, idx) => (
                  <div key={edu.id} className="p-4 rounded-xl bg-[#FAFAFA] border border-[#EDEDED] space-y-3 relative">
                    {educationList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setEducationList(educationList.filter(e => e.id !== edu.id))}
                        className="absolute top-3 right-3 text-[#999] hover:text-black"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) => {
                            const updated = [...educationList];
                            updated[idx].degree = e.target.value;
                            setEducationList(updated);
                          }}
                          placeholder="e.g. Master of Science (M.S.)"
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Field of Study</label>
                        <input
                          type="text"
                          value={edu.fieldOfStudy}
                          onChange={(e) => {
                            const updated = [...educationList];
                            updated[idx].fieldOfStudy = e.target.value;
                            setEducationList(updated);
                          }}
                          placeholder="e.g. Computer Science"
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Institution</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) => {
                            const updated = [...educationList];
                            updated[idx].institution = e.target.value;
                            setEducationList(updated);
                          }}
                          placeholder="e.g. Stanford University"
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Start Year</label>
                        <input
                          type="number"
                          value={edu.yearStart}
                          onChange={(e) => {
                            const updated = [...educationList];
                            updated[idx].yearStart = Number(e.target.value);
                            setEducationList(updated);
                          }}
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Graduation Year</label>
                        <input
                          type="text"
                          value={edu.yearEnd}
                          onChange={(e) => {
                            const updated = [...educationList];
                            updated[idx].yearEnd = e.target.value === 'Present' ? 'Present' : Number(e.target.value);
                            setEducationList(updated);
                          }}
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#666] hover:text-black cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Experience</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Work Experience */}
          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                  Work Experience History
                </span>
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="text-xs text-black font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role</span>
                </button>
              </div>

              <div className="space-y-3">
                {experienceList.map((exp, idx) => (
                  <div key={exp.id} className="p-4 rounded-xl bg-[#FAFAFA] border border-[#EDEDED] space-y-3 relative">
                    {experienceList.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setExperienceList(experienceList.filter(e => e.id !== exp.id))}
                        className="absolute top-3 right-3 text-[#999] hover:text-black"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Job Title</label>
                        <input
                          type="text"
                          value={exp.title}
                          onChange={(e) => {
                            const updated = [...experienceList];
                            updated[idx].title = e.target.value;
                            setExperienceList(updated);
                          }}
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Company</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => {
                            const updated = [...experienceList];
                            updated[idx].company = e.target.value;
                            setExperienceList(updated);
                          }}
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Dates</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={exp.startDate}
                            onChange={(e) => {
                              const updated = [...experienceList];
                              updated[idx].startDate = e.target.value;
                              setExperienceList(updated);
                            }}
                            placeholder="e.g. 2020"
                            className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                          />
                          <span className="text-[#999] text-xs">to</span>
                          <input
                            type="text"
                            value={exp.endDate}
                            onChange={(e) => {
                              const updated = [...experienceList];
                              updated[idx].endDate = e.target.value;
                              setExperienceList(updated);
                            }}
                            placeholder="e.g. Present"
                            className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Description</label>
                        <input
                          type="text"
                          value={exp.description}
                          onChange={(e) => {
                            const updated = [...experienceList];
                            updated[idx].description = e.target.value;
                            setExperienceList(updated);
                          }}
                          placeholder="Key achievements and leadership"
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#666] hover:text-black cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Certifications</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Certifications & Social Links */}
          {step === 4 && (
            <div className="space-y-5 animate-fadeIn">
              {/* Certifications */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">
                    Verified Certifications
                  </span>
                  <button
                    type="button"
                    onClick={handleAddCertification}
                    className="text-xs text-black font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Certification</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {certificationsList.map((cert, idx) => (
                    <div key={cert.id} className="p-3 rounded-xl bg-[#FAFAFA] border border-[#EDEDED] grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Certification Name</label>
                        <input
                          type="text"
                          value={cert.name}
                          onChange={(e) => {
                            const updated = [...certificationsList];
                            updated[idx].name = e.target.value;
                            setCertificationsList(updated);
                          }}
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Issuing Body</label>
                        <input
                          type="text"
                          value={cert.issuer}
                          onChange={(e) => {
                            const updated = [...certificationsList];
                            updated[idx].issuer = e.target.value;
                            setCertificationsList(updated);
                          }}
                          className="w-full p-2 bg-white rounded border border-[#EDEDED] text-xs font-medium"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-[#EDEDED] space-y-3">
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block">
                  Online Links & Portfolios
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      className="w-full p-2 bg-[#FAFAFA] rounded border border-[#EDEDED] text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">GitHub URL</label>
                    <input
                      type="url"
                      value={github}
                      onChange={(e) => setGithub(e.target.value)}
                      className="w-full p-2 bg-[#FAFAFA] rounded border border-[#EDEDED] text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Twitter / X URL</label>
                    <input
                      type="url"
                      value={twitter}
                      onChange={(e) => setTwitter(e.target.value)}
                      className="w-full p-2 bg-[#FAFAFA] rounded border border-[#EDEDED] text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Portfolio / Website</label>
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full p-2 bg-[#FAFAFA] rounded border border-[#EDEDED] text-xs font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#666] hover:text-black cursor-pointer"
                >
                  Back
                </button>
                <button
                  id="submit-mentor-profile-btn"
                  type="button"
                  onClick={handleSubmitMentor}
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Publish Profile</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
