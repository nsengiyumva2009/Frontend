import React, { useState } from 'react';
import {
  X, ShieldCheck, Lock, CheckCircle2, FileText, Download,
  Calendar, MapPin, User, Mail, Phone, ArrowLeft, Clock
} from 'lucide-react';
import { Listing, BookingServiceSelection, UserProfile, Booking } from '../types';
import { generateInvoicePDF } from '../utils/pdfGenerator';
import { formatFRW } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: Listing | null;
  startDate: string;
  endDate: string;
  selectedServices: BookingServiceSelection[];
  currentUser: UserProfile | null;
  onConfirmBooking: (newBooking: Booking) => void;
  onOpenAuth: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  listing,
  startDate,
  endDate,
  selectedServices,
  currentUser,
  onConfirmBooking,
  onOpenAuth,
}) => {
  if (!isOpen || !listing) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Guest Details State
  const [guestName, setGuestName] = useState(currentUser?.fullName || '');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || '');
  const [guestPhone, setGuestPhone] = useState(currentUser?.phone || '+250 ');
  const [idNumber, setIdNumber] = useState(currentUser?.idNumber || '1199880012345678');
  const [isProcessing, setIsProcessing] = useState(false);

  // Confirmed booking ref for PDF download
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Calculate rental days
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const totalDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Pricing
  const baseTotal = listing.pricePerDay * totalDays;
  const servicesTotal = selectedServices.reduce((acc, s) => {
    if (s.priceUnit === 'per_day') return acc + s.price * totalDays;
    return acc + s.price;
  }, 0);

  const subtotal = baseTotal + servicesTotal;
  const serviceFee = Math.round(subtotal * 0.05);
  const tax = Math.round(subtotal * 0.08);
  const totalPrice = subtotal + serviceFee + tax;

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const invoiceId = `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const newBooking: Booking = {
        id: invoiceId,
        userId: currentUser?.id || `usr_guest_${Date.now()}`,
        userName: guestName || currentUser?.fullName || 'Valued Guest',
        userEmail: guestEmail || currentUser?.email || 'guest@example.com',
        userPhone: guestPhone || currentUser?.phone || '+250 788 000 000',
        userProfile: currentUser || undefined,
        listingId: listing.id,
        listingType: listing.type,
        itemTitle: listing.title,
        itemImage: listing.images[0],
        location: listing.location,
        startDate,
        endDate,
        totalDays,
        dailyRate: listing.pricePerDay,
        selectedServices,
        subtotal,
        serviceFee,
        tax,
        totalPrice,
        paymentMethod: 'card',
        paymentLast4: idNumber.slice(-4) || '5678',
        idNumber: idNumber,
        status: 'pending_payment',
        paymentConfirmed: false,
        receiptPermitted: false,
        bookingDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
      };

      setConfirmedBooking(newBooking);
      onConfirmBooking(newBooking);
      setIsProcessing(false);
      setStep(4);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-100 my-auto">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-slate-900 via-amber-950/50 to-slate-900 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {step > 1 && step < 4 && (
              <button
                onClick={() => setStep((step - 1) as any)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Secure Rental Booking</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                {step === 1 && '1. Review Reservation'}
                {step === 2 && '2. Guest Information'}
                {step === 3 && '3. Identification & Payment Confirmation'}
                {step === 4 && 'Booking Request Submitted!'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800/80 rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Steps Indicator */}
        <div className="grid grid-cols-4 border-b border-slate-800 bg-slate-950/60 text-center py-2.5 text-[11px] font-bold uppercase tracking-wider">
          <span className={step >= 1 ? 'text-amber-400' : 'text-slate-600'}>1. Summary</span>
          <span className={step >= 2 ? 'text-amber-400' : 'text-slate-600'}>2. Details</span>
          <span className={step >= 3 ? 'text-amber-400' : 'text-slate-600'}>3. ID & Pay</span>
          <span className={step === 4 ? 'text-amber-400' : 'text-slate-600'}>4. Confirmation</span>
        </div>

        {/* Content Body */}
        <div className="p-6">
          
          {/* STEP 1: Summary */}
          {step === 1 && (
            <div className="space-y-6">
              
              {/* Item Card */}
              <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-800">
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-24 h-20 rounded-xl object-cover border border-slate-700 shrink-0"
                />
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                    {listing.type.toUpperCase()}
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">{listing.title}</h4>
                  <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{listing.location}</span>
                  </p>
                </div>
              </div>

              {/* Dates & Pricing Breakdown */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>Rental Duration: {startDate} to {endDate}</span>
                  </div>
                  <span className="text-amber-400 font-bold">{totalDays} Day(s)</span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-300">
                    <span>Base Rate ({formatFRW(listing.pricePerDay)} x {totalDays} days)</span>
                    <span className="font-semibold">{formatFRW(baseTotal)}</span>
                  </div>

                  {selectedServices.map((srv) => (
                    <div key={srv.serviceId} className="flex justify-between text-amber-300">
                      <span>+ {srv.title} ({srv.priceUnit.replace('_', ' ')})</span>
                      <span className="font-semibold">+{formatFRW(srv.priceUnit === 'per_day' ? srv.price * totalDays : srv.price)}</span>
                    </div>
                  ))}

                  <div className="flex justify-between text-slate-400">
                    <span>Service Fee (5%)</span>
                    <span>{formatFRW(serviceFee)}</span>
                  </div>

                  <div className="flex justify-between text-slate-400">
                    <span>Taxes & Local Levy (8%)</span>
                    <span>{formatFRW(tax)}</span>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline font-bold text-sm">
                    <span className="text-white">Total Amount</span>
                    <span className="text-xl font-black text-amber-400">{formatFRW(totalPrice)}</span>
                  </div>
                </div>
              </div>

              {/* User Sign in Prompt if Guest */}
              {!currentUser && (
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between">
                  <div>
                    <span className="font-bold block">Sign in required to save booking history</span>
                    <span className="text-[11px] text-amber-400/80">Register or login to track your reservation in your account.</span>
                  </div>
                  <button
                    onClick={onOpenAuth}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-xl text-xs shrink-0"
                  >
                    Sign In Now
                  </button>
                </div>
              )}

              <button
                onClick={() => setStep(2)}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-2xl text-sm uppercase tracking-wider shadow-lg shadow-amber-500/20"
              >
                Continue to Guest Info →
              </button>
            </div>
          )}

          {/* STEP 2: Guest Details */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full Legal Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="sarah@example.com"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+250 788 123 456"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!guestName || !guestEmail) {
                    alert('Please fill in your name and email');
                    return;
                  }
                  setStep(3);
                }}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-2xl text-sm uppercase tracking-wider shadow-lg shadow-amber-500/20 mt-4"
              >
                Proceed to Payment Details →
              </button>
            </div>
          )}

          {/* STEP 3: Identification & Payment Gateway Form */}
          {step === 3 && (
            <form onSubmit={handleProcessPayment} className="space-y-4">
              
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Payment Verification Notice</span>
                </div>
                <p className="text-xs text-slate-400">
                  Enter your official ID Number below. Upon submitting your booking request, the admin will verify and confirm your payment before the official PDF receipt can be downloaded.
                </p>
              </div>

              {/* ID Number Field */}
              <div>
                <label className="block text-xs font-semibold text-amber-300 mb-1">
                  ID Number *
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                  <input
                    type="text"
                    required
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder="1199880012345678"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
                <span className="text-[11px] text-slate-400 mt-1 block">National ID or Passport Number for reservation verification.</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 flex justify-between items-center">
                <div>
                  <span className="text-xs text-slate-400 block">Total Due</span>
                  <span className="text-lg font-black text-amber-400">{formatFRW(totalPrice)}</span>
                </div>
                <span className="text-[11px] bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30 font-bold">
                  Payment Confirmation Pending
                </span>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-2xl text-sm uppercase tracking-wider shadow-xl shadow-amber-500/20 active:scale-[0.99] flex items-center justify-center space-x-2 mt-4 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                    <span>Submitting Booking Request...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Submit Booking & Request Confirmation ({formatFRW(totalPrice)})</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* STEP 4: Success & Admin Permission Warning */}
          {step === 4 && confirmedBooking && (
            <div className="text-center space-y-6 py-4 animate-scale-up">
              <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-500 text-amber-400 flex items-center justify-center mx-auto shadow-xl shadow-amber-500/10">
                <Clock className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Request Pending Admin Confirmation</span>
                <h2 className="text-2xl font-black text-white mt-1">Booking Request Submitted!</h2>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  Your reservation reference is <span className="text-amber-400 font-mono font-bold">{confirmedBooking.id}</span>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-left text-xs space-y-2">
                <div className="flex items-center space-x-2 text-amber-300 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Payment Permission Required</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Before you can download your official PDF receipt, the admin must verify and confirm your payment in their dashboard. Once confirmed, your PDF receipt download will be enabled automatically in your profile dashboard!
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Rented Item:</span>
                  <span className="font-bold text-white">{confirmedBooking.itemTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Guest ID Number:</span>
                  <span className="font-mono text-slate-200">{confirmedBooking.idNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Rental Period:</span>
                  <span className="font-bold text-amber-300">{confirmedBooking.startDate} to {confirmedBooking.endDate} ({confirmedBooking.totalDays} days)</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-800">
                  <span className="text-slate-400">Total Amount:</span>
                  <span className="font-black text-amber-400 text-sm">{formatFRW(confirmedBooking.totalPrice)}</span>
                </div>
              </div>

              {/* Receipt PDF Action */}
              <div className="space-y-3">
                {confirmedBooking.paymentConfirmed || confirmedBooking.receiptPermitted ? (
                  <button
                    onClick={() => generateInvoicePDF(confirmedBooking)}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2 transition-all"
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>Download Official PDF Receipt Invoice</span>
                  </button>
                ) : (
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 text-xs flex items-center justify-center space-x-2">
                    <Lock className="w-4 h-4 text-amber-400" />
                    <span>PDF Receipt Download Locked Until Admin Payment Confirmation</span>
                  </div>
                )}

                <button
                  onClick={onClose}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 rounded-2xl text-xs uppercase tracking-wider transition-colors"
                >
                  Close & View My Dashboard
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

