import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Clock, 
  Calendar, 
  Briefcase, 
  GraduationCap, 
  RotateCcw,
  Target
} from 'lucide-react';
import { Mentor } from '../types';

interface CandidateMatcherModalProps {
  mentors: Mentor[];
  onClose: () => void;
  onSelectMentor: (mentor: Mentor) => void;
  onBookMentor: (mentor: Mentor) => void;
}

export const CandidateMatcherModal: React.FC<CandidateMatcherModalProps> = ({
  mentors,
  onClose,
  onSelectMentor,
  onBookMentor,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Candidate Reference Inputs
  const [currentRole, setCurrentRole] = useState('');
  const [currentCompany, setCurrentCompany] = useState('');
  const [yearsExp, setYearsExp] = useState<number>(3);
  const [targetDomain, setTargetDomain] = useState<string>('Engineering & Tech');
  const [primaryGoal, setPrimaryGoal] = useState<string>('System Design & Technical Architecture');
  const [timeframe, setTimeframe] = useState<string>('This Week (Urgent)');
  const [preferredRate, setPreferredRate] = useState<string>('any');

  const [matchedResults, setMatchedResults] = useState<{
    mentor: Mentor;
    score: number;
    reasons: string[];
  }[]>([]);

  const handleRunMatch = () => {
    const scored = mentors.map((m) => {
      let score = 70;
      const reasons: string[] = [];

      // Category matching
      if (m.category.toLowerCase().includes(targetDomain.toLowerCase()) || targetDomain.toLowerCase().includes(m.category.toLowerCase())) {
        score += 15;
        reasons.push(`Direct domain alignment in ${m.category}`);
      }

      // Seniority matching
      if (m.yearsOfExperience >= yearsExp + 3) {
        score += 8;
        reasons.push(`${m.yearsOfExperience}+ years experience provides senior mentorship`);
      }

      // Target candidates list
      const matchesTarget = m.targetCandidates.some(tc => 
        tc.toLowerCase().includes(currentRole.toLowerCase()) || 
        tc.toLowerCase().includes('engineer') ||
        tc.toLowerCase().includes('career')
      );
      if (matchesTarget) {
        score += 10;
        reasons.push(`Mentor specifically targets candidate references like yours`);
      }

      // Availability check
      if (timeframe.includes('This Week') && m.availableThisWeek) {
        score += 10;
        reasons.push(`Live slots open this week for rapid scheduling`);
      }

      // Rate preference
      if (preferredRate === 'free' && m.hourlyRate === 0) {
        score += 5;
        reasons.push(`Free volunteer mentorship`);
      }

      // Cap at 99%
      score = Math.min(score, 99);

      return {
        mentor: m,
        score,
        reasons: reasons.slice(0, 3),
      };
    });

    scored.sort((a, b) => b.score - a.score);
    setMatchedResults(scored);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setMatchedResults([]);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        id="candidate-matcher-modal-container"
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#EDEDED] overflow-hidden relative"
      >
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#EDEDED] relative shrink-0">
          <button
            id="close-matcher-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#F5F5F5] text-[#999] hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#1A1A1A]">
                Candidate Reference Matcher
              </h2>
              <p className="text-xs text-[#666]">
                Find the ideal mentor based on your professional reference and scheduling needs.
              </p>
            </div>
          </div>

          {/* Stepper Progress */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#EDEDED] text-xs">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 flex items-center gap-1.5">
                <span className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                  step === s ? 'bg-black text-white' : step > s ? 'bg-black text-white' : 'bg-[#F5F5F5] text-[#999]'
                }`}>
                  {step > s ? '✓' : s}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#666]">
                  {s === 1 ? 'Background' : s === 2 ? 'Goals' : 'Urgency'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: CANDIDATE REFERENCE / BACKGROUND */}
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-1">Step 1</span>
                <h3 className="text-base font-bold text-[#1A1A1A]">
                  What is your current candidate background?
                </h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Current Job Title / Role</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer II / Senior Product Analyst"
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Current Company or Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. Fintech Startup / Amazon / Student"
                    value={currentCompany}
                    onChange={(e) => setCurrentCompany(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
                    Years of Professional Experience: <strong className="text-black">{yearsExp} years</strong>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={15}
                    value={yearsExp}
                    onChange={(e) => setYearsExp(Number(e.target.value))}
                    className="w-full accent-black cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#999] uppercase tracking-wider font-bold">
                    <span>Entry (0)</span>
                    <span>Mid (5)</span>
                    <span>Senior (10+)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">Target Mentorship Domain</label>
                  <select
                    value={targetDomain}
                    onChange={(e) => setTargetDomain(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-[#EDEDED] text-xs font-medium focus:ring-1 focus:ring-black outline-none bg-[#FAFAFA]"
                  >
                    <option value="Engineering & Tech">Engineering & Tech</option>
                    <option value="Product & Management">Product & Management</option>
                    <option value="Data Science & AI">Data Science & AI</option>
                    <option value="Design & UX">Design & UX</option>
                    <option value="Leadership & Exec">Leadership & Exec</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: GOALS */}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-1">Step 2</span>
                <h3 className="text-base font-bold text-[#1A1A1A]">
                  What is your primary mentorship objective?
                </h3>
              </div>

              <div className="space-y-2">
                {[
                  'System Design & Technical Architecture Review',
                  'Resume & Portfolio Deep-Dive',
                  'Staff/Principal Promotion Strategy',
                  'Executive Leadership & Stakeholder Management',
                  'Mock Technical & Behavioral Interview',
                  'Career Pivot into AI / Engineering',
                ].map((goal) => (
                  <div
                    key={goal}
                    onClick={() => setPrimaryGoal(goal)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      primaryGoal === goal
                        ? 'border-black bg-black text-white'
                        : 'border-[#EDEDED] hover:border-black bg-[#FAFAFA] text-[#1A1A1A]'
                    }`}
                  >
                    <span className="text-xs font-bold">{goal}</span>
                    {primaryGoal === goal && <CheckCircle2 className="w-4 h-4 text-white" />}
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
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: TIMEFRAME & RATE */}
          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-1">Step 3</span>
                <h3 className="text-base font-bold text-[#1A1A1A]">
                  Timeline and Rate Preferences
                </h3>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1.5">Availability Urgency</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    'This Week (Urgent)',
                    'Within Next 2 Weeks',
                    'Flexible Schedule',
                    'Weekend Sessions Preferred',
                  ].map((tf) => (
                    <div
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`p-3 rounded-xl border cursor-pointer text-xs font-bold transition-all ${
                        timeframe === tf
                          ? 'border-black bg-black text-white'
                          : 'border-[#EDEDED] bg-[#FAFAFA] text-[#1A1A1A] hover:border-black'
                      }`}
                    >
                      {tf}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1.5">Rate Preference</label>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    onClick={() => setPreferredRate('any')}
                    className={`p-3 rounded-xl border cursor-pointer text-xs font-bold transition-all text-center ${
                      preferredRate === 'any'
                        ? 'border-black bg-black text-white'
                        : 'border-[#EDEDED] bg-[#FAFAFA] text-[#1A1A1A] hover:border-black'
                    }`}
                  >
                    Any Rate (Free or Paid)
                  </div>
                  <div
                    onClick={() => setPreferredRate('free')}
                    className={`p-3 rounded-xl border cursor-pointer text-xs font-bold transition-all text-center ${
                      preferredRate === 'free'
                        ? 'border-black bg-black text-white'
                        : 'border-[#EDEDED] bg-[#FAFAFA] text-[#1A1A1A] hover:border-black'
                    }`}
                  >
                    Volunteer / Free Only
                  </div>
                </div>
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
                  id="btn-calculate-match"
                  type="button"
                  onClick={handleRunMatch}
                  className="px-6 py-2.5 bg-black hover:bg-[#222] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Calculate Matches</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: RESULTS */}
          {step === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-[#EDEDED] pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">Matching Results</span>
                  <h3 className="text-base font-bold text-[#1A1A1A]">
                    Top Matched Mentors ({matchedResults.length})
                  </h3>
                </div>
                <button
                  onClick={handleReset}
                  className="text-xs font-bold uppercase tracking-wider text-[#666] hover:text-black flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Modify Criteria</span>
                </button>
              </div>

              <div className="space-y-4">
                {matchedResults.slice(0, 4).map(({ mentor, score, reasons }) => (
                  <div
                    key={mentor.id}
                    className="p-5 rounded-2xl bg-white border border-[#EDEDED] hover:border-black transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5">
                        <img
                          src={mentor.avatar}
                          alt={mentor.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover border border-[#EDEDED]"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 
                              onClick={() => { onClose(); onSelectMentor(mentor); }}
                              className="font-bold text-sm text-[#1A1A1A] hover:text-black cursor-pointer"
                            >
                              {mentor.name}
                            </h4>
                            <span className="text-[9px] uppercase tracking-widest font-bold bg-black text-white px-2 py-0.5 rounded">
                              {score}% Match
                            </span>
                          </div>
                          <p className="text-xs text-[#666]">
                            {mentor.title} @ <strong className="text-black">{mentor.company}</strong>
                          </p>
                          <span className="text-[10px] text-[#999] uppercase tracking-wider font-bold">
                            {mentor.yearsOfExperience} Yrs Exp • {mentor.hourlyRate === 0 ? 'Free' : `$${mentor.hourlyRate}/hr`}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-black flex items-center gap-1 justify-end">
                          <Star className="w-3.5 h-3.5 fill-black text-black" />
                          {mentor.rating}
                        </span>
                      </div>
                    </div>

                    {/* Match Reasons */}
                    <div className="bg-[#FAFAFA] rounded-xl p-3 space-y-1 text-xs border border-[#EDEDED]">
                      <span className="text-[9px] uppercase tracking-widest font-bold text-[#A0A0A0] block">
                        Why this is a strong match:
                      </span>
                      {reasons.map((r, i) => (
                        <div key={i} className="flex items-center gap-2 text-[#444] text-[11px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>

                    {/* Quick CTAs */}
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        onClick={() => { onClose(); onSelectMentor(mentor); }}
                        className="px-3 py-1.5 rounded-lg border border-[#EDEDED] hover:border-black text-xs font-bold uppercase tracking-wider text-[#1A1A1A] cursor-pointer"
                      >
                        View Profile
                      </button>
                      <button
                        onClick={() => { onClose(); onBookMentor(mentor); }}
                        className="px-4 py-1.5 rounded-lg bg-black hover:bg-[#222] text-white text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer"
                      >
                        Book Slot
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
