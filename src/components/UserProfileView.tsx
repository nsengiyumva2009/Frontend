import React, { useState } from 'react';
import {
  User, Mail, Phone, FileText, Calendar, Download, Clock, CheckCircle2,
  AlertCircle, MessageSquare, Send, ShieldCheck, MapPin, Car, Home, Sparkles, Lock
} from 'lucide-react';
import { UserProfile, Booking, ContactMessage } from '../types';
import { generateInvoicePDF } from '../utils/pdfGenerator';
import { formatFRW } from '../utils/currency';

interface UserProfileViewProps {
  user: UserProfile;
  userBookings: Booking[];
  onSendMessageToAdmin: (subject: string, message: string) => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  user,
  userBookings,
  onSendMessageToAdmin,
  onUpdateProfile,
}) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'profile' | 'support'>('bookings');

  // Contact form state
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  // Profile Edit State
  const [phone, setPhone] = useState(user.phone || '(+250) ');
  const [address, setAddress] = useState(user.address || 'Kigali, Rwanda');
  const [driverLicense, setDriverLicense] = useState(user.driverLicense || user.idNumber || '');
  const [profileSaveSuccess, setProfileSaveSuccess] = useState(false);

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !message) return;

    onSendMessageToAdmin(subject, message);
    setSubject('');
    setMessage('');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 4000);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({ phone, address, driverLicense, idNumber: driverLicense });
    setProfileSaveSuccess(true);
    setTimeout(() => setProfileSaveSuccess(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Top Banner Profile Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="flex items-center space-x-5">
          {/* User Initials Badge - no auto image */}
          <div className="w-20 h-20 rounded-2xl bg-slate-800 border-2 border-amber-400/80 flex items-center justify-center text-amber-400 font-extrabold text-2xl shadow-xl shrink-0">
            {user.fullName ? user.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'US'}
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-extrabold text-white">{user.fullName}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold uppercase tracking-wider">
                {user.role === 'admin' ? 'Administrator' : 'VIP Member'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center space-x-2">
              <span>{user.email}</span>
              <span>•</span>
              <span>Member since {user.joinedAt}</span>
            </p>
            {(user.idNumber || user.driverLicense) && (
              <span className="inline-block text-[11px] font-mono text-slate-300 mt-2 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
                National ID Number: {user.idNumber || user.driverLicense}
              </span>
            )}
          </div>
        </div>

        {/* Quick Stats Badges */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="flex-1 md:flex-initial bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-center">
            <span className="block text-2xl font-black text-amber-400">{userBookings.length}</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Total Bookings</span>
          </div>
          <div className="flex-1 md:flex-initial bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-center">
            <span className="block text-2xl font-black text-emerald-400">
              {userBookings.filter((b) => b.paymentConfirmed).length}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Confirmed Paid</span>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-slate-800 space-x-2">
        <button
          onClick={() => setActiveTab('bookings')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeTab === 'bookings'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          My Rental Reservations ({userBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeTab === 'profile'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Profile & Documents
        </button>
        <button
          onClick={() => setActiveTab('support')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
            activeTab === 'support'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Concierge Support & History
        </button>
      </div>

      {/* TAB 1: My Bookings */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {userBookings.length === 0 ? (
            <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-3">
              <Calendar className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No Rental Reservations Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Explore our fleet of luxury sports cars and beachfront estates to place your first reservation.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {userBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-3xl p-6 transition-all shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  {/* Left Listing Info */}
                  <div className="flex items-start space-x-4">
                    <img
                      src={b.itemImage}
                      alt={b.itemTitle}
                      className="w-24 h-20 rounded-2xl object-cover border border-slate-700 shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                          {b.listingType.toUpperCase()}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-400">{b.id}</span>
                      </div>
                      <h3 className="text-base font-bold text-white">{b.itemTitle}</h3>
                      <p className="text-xs text-slate-400 flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>{b.location}</span>
                      </p>
                      <div className="text-xs text-slate-300 font-medium pt-1">
                        <Calendar className="w-3.5 h-3.5 inline text-amber-400 mr-1" />
                        <span>{b.startDate} to {b.endDate}</span>
                        <span className="text-slate-500 mx-1">•</span>
                        <span className="text-amber-300 font-bold">{b.totalDays} Day(s)</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Status & PDF Action */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-800">
                    <div className="text-left lg:text-right">
                      <div className="flex items-center space-x-2 lg:justify-end mb-1">
                        {b.paymentConfirmed ? (
                          <span className="inline-flex items-center space-x-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Payment Confirmed</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center space-x-1 bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Awaiting Admin Payment Confirmation</span>
                          </span>
                        )}
                      </div>

                      <div className="text-lg font-black text-amber-400">
                        {formatFRW(b.totalPrice)}
                      </div>
                    </div>

                    {/* PDF Receipt Button with Admin Permission Check */}
                    {b.receiptPermitted || b.paymentConfirmed ? (
                      <button
                        onClick={() => generateInvoicePDF(b)}
                        className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg"
                      >
                        <Download className="w-4 h-4 stroke-[2.5]" />
                        <span>Download PDF Receipt</span>
                      </button>
                    ) : (
                      <div className="flex items-center space-x-2 bg-slate-800/80 border border-slate-700/80 text-slate-400 px-3.5 py-2 rounded-xl text-xs font-medium">
                        <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Receipt requires admin payment confirmation</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Profile Settings */}
      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSave} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 max-w-2xl">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <User className="w-5 h-5 text-amber-400" />
            <span>Personal & National ID Verification Details</span>
          </h2>

          {profileSaveSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
              Profile details saved successfully!
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                disabled
                value={user.fullName}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
              <input
                type="text"
                disabled
                value={user.email}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(+250) 788 123 456"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">National ID Number</label>
              <input
                type="text"
                value={driverLicense}
                onChange={(e) => setDriverLicense(e.target.value)}
                placeholder="11998800112233"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Billing / Residential Address</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Kigali, Rwanda"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>

          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md"
          >
            Save Profile Changes
          </button>
        </form>
      )}

      {/* TAB 3: Concierge Contact History */}
      {activeTab === 'support' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Send Message Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-amber-400" />
              <span>Contact Concierge Team</span>
            </h2>

            {sentSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                Your message has been delivered to the admin dashboard!
              </div>
            )}

            <form onSubmit={handleSupportSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Subject / Reservation Inquiry</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Payment Confirmation Inquiry"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Message Details</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please state any specific questions or special requests for your stay..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-amber-500/20"
              >
                <Send className="w-4 h-4" />
                <span>Send Message to Admin</span>
              </button>
            </form>
          </div>

          {/* Contact History Log */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>Contact History & Admin Replies</span>
            </h2>

            {(!user.contactHistory || user.contactHistory.length === 0) ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No past messages in history.
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {user.contactHistory.map((msg) => (
                  <div key={msg.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-xs text-amber-300">{msg.subject}</span>
                      <span className="text-[10px] text-slate-500">{msg.date}</span>
                    </div>
                    <p className="text-xs text-slate-300">{msg.message}</p>

                    {msg.replyNote && (
                      <div className="mt-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
                        <span className="font-bold block text-[10px] uppercase text-amber-400 mb-0.5">Admin Reply:</span>
                        {msg.replyNote}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
