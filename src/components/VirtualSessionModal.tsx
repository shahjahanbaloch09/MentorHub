import React, { useState, useEffect } from 'react';
import { 
  X, 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  PhoneOff, 
  MessageSquare, 
  Share2, 
  Sparkles, 
  FileText, 
  Star, 
  CheckCircle2, 
  Clock, 
  Smile, 
  Send,
  Users
} from 'lucide-react';
import { Booking, Mentor } from '../types';

interface VirtualSessionModalProps {
  booking: Booking;
  mentor?: Mentor;
  onClose: () => void;
  onCompleteSession: (bookingId: string) => void;
}

export const VirtualSessionModal: React.FC<VirtualSessionModalProps> = ({
  booking,
  mentor,
  onClose,
  onCompleteSession,
}) => {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(140);
  const [sessionNotes, setSessionNotes] = useState(
    `• Reviewed career roadmap from Senior to Staff Engineer.\n• Discussed cross-team influence and architectural decision records (ADRs).\n• Action item: Prepare next quarter's distributed cache proposal.`
  );
  const [activeSideTab, setActiveSideTab] = useState<'agenda' | 'notes' | 'chat'>('agenda');
  const [chatMessages, setChatMessages] = useState<{ sender: string; text: string; time: string }[]>([
    { sender: booking.mentorName, text: "Hi Alex! Glad we're connecting today. Looking forward to going over your questions.", time: "10:01 AM" },
    { sender: "You", text: "Thanks for meeting! I have our discussion notes ready.", time: "10:02 AM" },
  ]);
  const [newChatMsg, setNewChatMsg] = useState('');
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [userRating, setUserRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('Incredible advice and actionable guidance on system design!');

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatMsg.trim()) return;
    setChatMessages([...chatMessages, { sender: 'You', text: newChatMsg, time: 'Now' }]);
    setNewChatMsg('');
  };

  const handleEndCall = () => {
    setIsRatingOpen(true);
  };

  const handleFinishRating = () => {
    onCompleteSession(booking.id);
    setIsRatingOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black flex flex-col animate-fadeIn">
      {/* Top Video Header */}
      <div className="h-16 px-6 bg-black border-b border-white/10 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center font-bold text-xs">
            M.
          </div>
          <div>
            <h2 className="font-bold text-sm text-white flex items-center gap-2">
              <span>{booking.offeringTitle}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </h2>
            <p className="text-[10px] text-white/50 uppercase tracking-wider font-bold">
              With {booking.mentorName} • {booking.mentorCompany}
            </p>
          </div>
        </div>

        {/* Live Timer */}
        <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/10 text-xs font-mono">
          <Clock className="w-3.5 h-3.5 text-white/70" />
          <span>{formatTimer(elapsedSeconds)} / {booking.durationMinutes}:00</span>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-[#111]">
        {/* Video Stage */}
        <div className="flex-1 p-4 sm:p-6 flex flex-col gap-4 justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {/* Mentor Video Feed */}
            <div className="relative rounded-2xl bg-black border border-white/10 overflow-hidden flex items-center justify-center group shadow-xl">
              <img
                src={booking.mentorAvatar}
                alt={booking.mentorName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-black/80 text-white text-xs font-bold uppercase tracking-wider border border-white/10">
                  {booking.mentorName} (Mentor)
                </span>
                <span className="p-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                  Active Mic
                </span>
              </div>
            </div>

            {/* Candidate / User Video Feed */}
            <div className="relative rounded-2xl bg-[#1A1A1A] border border-white/10 overflow-hidden flex items-center justify-center">
              {videoOn ? (
                <div className="w-full h-full bg-gradient-to-br from-neutral-900 to-black flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white text-xl font-bold mb-3">
                    AR
                  </div>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Alex Rivera (Candidate)</span>
                  <span className="text-[10px] text-white/50 mt-1">{booking.candidateReferenceRole}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-white/40">
                  <VideoOff className="w-12 h-12 mb-2" />
                  <span className="text-xs">Camera is Off</span>
                </div>
              )}

              <div className="absolute bottom-4 left-4">
                <span className="px-2.5 py-1 rounded bg-black/80 text-white text-xs font-bold uppercase tracking-wider border border-white/10">
                  You ({booking.candidateName})
                </span>
              </div>
            </div>
          </div>

          {/* Video Control Bar */}
          <div className="bg-black/90 border border-white/10 rounded-2xl p-3 flex items-center justify-center gap-3 max-w-md mx-auto w-full shadow-2xl">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`p-3 rounded-xl transition-all ${
                micOn ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-rose-600 text-white'
              }`}
            >
              {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setVideoOn(!videoOn)}
              className={`p-3 rounded-xl transition-all ${
                videoOn ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-rose-600 text-white'
              }`}
            >
              {videoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setScreenShare(!screenShare)}
              className={`p-3 rounded-xl transition-all ${
                screenShare ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              id="end-virtual-call-btn"
              onClick={handleEndCall}
              className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <PhoneOff className="w-4 h-4" />
              <span>End Call</span>
            </button>
          </div>
        </div>

        {/* Side Panel: Agenda / Prep Notes / Chat */}
        <div className="w-full lg:w-96 bg-white border-l border-[#EDEDED] flex flex-col shrink-0">
          {/* Side Tabs */}
          <div className="flex border-b border-[#EDEDED] text-xs font-bold uppercase tracking-widest bg-[#FAFAFA]">
            {[
              { id: 'agenda', label: 'Agenda & Goals' },
              { id: 'notes', label: 'Live Notes' },
              { id: 'chat', label: 'Chat' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveSideTab(t.id as any)}
                className={`flex-1 py-3.5 text-center transition-colors border-b-2 cursor-pointer ${
                  activeSideTab === t.id
                    ? 'border-black text-black bg-white'
                    : 'border-transparent text-[#999] hover:text-black'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-5 flex-1 overflow-y-auto space-y-4">
            {/* AGENDA */}
            {activeSideTab === 'agenda' && (
              <div className="space-y-4 text-xs animate-fadeIn">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-1">Candidate Reference</span>
                  <div className="p-3 bg-[#FAFAFA] rounded-xl border border-[#EDEDED] font-bold text-[#1A1A1A]">
                    {booking.candidateReferenceRole}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-1">Session Goals</span>
                  <div className="p-3 bg-[#FAFAFA] rounded-xl border border-[#EDEDED] text-[#444] leading-relaxed">
                    {booking.candidateGoals}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0] block mb-2">Recommended Discussion Roadmap</span>
                  <div className="space-y-2">
                    {[
                      '1. 00-05m: Candidate background & context review',
                      '2. 05-25m: Deep dive into technical/career objectives',
                      '3. 25-40m: Real-world case study or portfolio critique',
                      '4. 40-45m: Next action items and feedback roadmap',
                    ].map((step, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-[#FAFAFA] border border-[#EDEDED] text-[#555] font-medium">
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* LIVE NOTES */}
            {activeSideTab === 'notes' && (
              <div className="h-full flex flex-col space-y-2 animate-fadeIn">
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">Collaborative Scratchpad</span>
                <textarea
                  value={sessionNotes}
                  onChange={(e) => setSessionNotes(e.target.value)}
                  className="flex-1 w-full p-3 rounded-xl border border-[#EDEDED] text-xs font-mono text-[#1A1A1A] outline-none focus:ring-1 focus:ring-black bg-[#FAFAFA] resize-none"
                />
              </div>
            )}

            {/* LIVE CHAT */}
            {activeSideTab === 'chat' && (
              <div className="h-full flex flex-col justify-between space-y-3 animate-fadeIn">
                <div className="space-y-2.5 overflow-y-auto flex-1 pr-1">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl text-xs space-y-1 ${
                        msg.sender === 'You'
                          ? 'bg-black text-white ml-6'
                          : 'bg-[#FAFAFA] text-[#1A1A1A] mr-6 border border-[#EDEDED]'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] font-bold opacity-75">
                        <span>{msg.sender}</span>
                        <span>{msg.time}</span>
                      </div>
                      <p>{msg.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-[#EDEDED]">
                  <input
                    type="text"
                    value={newChatMsg}
                    onChange={(e) => setNewChatMsg(e.target.value)}
                    placeholder="Send a message or link..."
                    className="flex-1 p-2 rounded-lg border border-[#EDEDED] text-xs outline-none focus:ring-1 focus:ring-black bg-[#FAFAFA]"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-lg bg-black text-white hover:bg-[#222]"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Post Session Rating Modal */}
      {isRatingOpen && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center space-y-5 border border-[#EDEDED] shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center mx-auto">
              <Star className="w-6 h-6" />
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#A0A0A0]">Session Complete</span>
              <h3 className="text-xl font-bold text-[#1A1A1A] mt-1">Rate your session with {booking.mentorName}</h3>
              <p className="text-xs text-[#666] mt-1">
                Your feedback helps maintain high-quality verified mentorship.
              </p>
            </div>

            {/* Stars */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setUserRating(star)}
                  className="p-1 text-black hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-7 h-7 ${
                      star <= userRating ? 'fill-black text-black' : 'text-[#DDD]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Leave a review for your mentor..."
              className="w-full p-3 rounded-xl border border-[#EDEDED] text-xs text-[#1A1A1A] outline-none focus:ring-1 focus:ring-black bg-[#FAFAFA]"
            />

            <button
              id="submit-session-rating-btn"
              onClick={handleFinishRating}
              className="w-full py-3 bg-black hover:bg-[#222] text-white rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
            >
              Submit Review & Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
