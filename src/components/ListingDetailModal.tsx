import React, { useState } from 'react';
import {
  X, Star, MapPin, Calendar, CheckCircle2, ShieldCheck, Car, Home,
  Sparkles, Users, Fuel, Gauge, BedDouble, Bath, Plus, Check, Award
} from 'lucide-react';
import { Listing, ExtraService, BookingServiceSelection } from '../types';
import { formatFRW } from '../utils/currency';

interface ListingDetailModalProps {
  listing: Listing | null;
  isOpen: boolean;
  onClose: () => void;
  extraServices: ExtraService[];
  onStartCheckout: (
    listing: Listing,
    startDate: string,
    endDate: string,
    selectedServices: BookingServiceSelection[]
  ) => void;
}

export const ListingDetailModal: React.FC<ListingDetailModalProps> = ({
  listing,
  isOpen,
  onClose,
  extraServices,
  onStartCheckout,
}) => {
  if (!isOpen || !listing) return null;

  // Selected Image Index
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);

  // Default dates: tomorrow to 3 days later
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextThreeDays = new Date(tomorrow);
  nextThreeDays.setDate(nextThreeDays.getDate() + 3);

  const formatDateStr = (d: Date) => d.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(formatDateStr(tomorrow));
  const [endDate, setEndDate] = useState(formatDateStr(nextThreeDays));
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  // Calculate rental days
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Selected extra services objects
  const activeExtraServicesList = extraServices.filter((s) => selectedServiceIds.includes(s.id));

  // Subtotal calculation
  const basePrice = listing.pricePerDay * diffDays;
  const servicesPrice = activeExtraServicesList.reduce((acc, s) => {
    if (s.priceUnit === 'per_day') return acc + s.price * diffDays;
    return acc + s.price;
  }, 0);

  const subtotal = basePrice + servicesPrice;
  const serviceFee = Math.round(subtotal * 0.05 * 100) / 100;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const totalPrice = subtotal + serviceFee + tax;

  const toggleService = (srvId: string) => {
    if (selectedServiceIds.includes(srvId)) {
      setSelectedServiceIds(selectedServiceIds.filter((id) => id !== srvId));
    } else {
      setSelectedServiceIds([...selectedServiceIds, srvId]);
    }
  };

  const handleCheckoutClick = () => {
    const formattedServicesSelections: BookingServiceSelection[] = activeExtraServicesList.map((s) => ({
      serviceId: s.id,
      title: s.title,
      price: s.price,
      priceUnit: s.priceUnit,
    }));

    onStartCheckout(listing, startDate, endDate, formattedServicesSelections);
  };

  const images = listing.images && listing.images.length > 0
    ? listing.images
    : ['https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-100 my-auto max-h-[92vh] flex flex-col">
        
        {/* Sticky Top Header Bar */}
        <div className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-md px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider flex items-center space-x-1">
              {listing.type === 'car' ? <Car className="w-3.5 h-3.5" /> : <Home className="w-3.5 h-3.5" />}
              <span>{listing.type.toUpperCase()}</span>
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{listing.location}</span>
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-full hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 overflow-y-auto space-y-8">
          
          {/* High-Res Gallery Section */}
          <div>
            <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl">
              <img
                src={images[selectedImgIdx]}
                alt={listing.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-slate-800">
                Photo {selectedImgIdx + 1} of {images.length}
              </div>
            </div>

            {/* Thumbnails Row */}
            {images.length > 1 && (
              <div className="flex items-center space-x-3 mt-3 overflow-x-auto pb-1 no-scrollbar">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIdx(idx)}
                    className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImgIdx === idx
                        ? 'border-amber-400 scale-105 shadow-md shadow-amber-500/20'
                        : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title & Price Header Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left 2 Cols: Main Info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{listing.rating.toFixed(2)} Rating</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400">{listing.reviewsCount} Verified Reviews</span>
                </div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">{listing.title}</h1>
                <p className="text-xs text-slate-400 mt-1 flex items-center space-x-1">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{listing.location}</span>
                </p>
              </div>

              {/* Description */}
              <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-800">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Overview & Experience</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{listing.description}</p>
              </div>

              {/* Specifications Grid */}
              <div>
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
                  {listing.type === 'car' ? 'Vehicle Specifications' : 'Estate Specifications'}
                </h3>

                {listing.type === 'car' && listing.carSpecs && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Brand & Model</span>
                      <span className="text-sm font-bold text-white">{listing.carSpecs.brand} {listing.carSpecs.model}</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Model Year</span>
                      <span className="text-sm font-bold text-white">{listing.carSpecs.year}</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Transmission</span>
                      <span className="text-sm font-bold text-white">{listing.carSpecs.transmission}</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Fuel Type</span>
                      <span className="text-sm font-bold text-white">{listing.carSpecs.fuelType}</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Seating Capacity</span>
                      <span className="text-sm font-bold text-white">{listing.carSpecs.seats} Passengers</span>
                    </div>
                  </div>
                )}

                {listing.type === 'house' && listing.houseSpecs && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Property Type</span>
                      <span className="text-sm font-bold text-white">{listing.houseSpecs.propertyType}</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Bedrooms</span>
                      <span className="text-sm font-bold text-white">{listing.houseSpecs.bedrooms} Suites</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Bathrooms</span>
                      <span className="text-sm font-bold text-white">{listing.houseSpecs.bathrooms} Baths</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Max Occupancy</span>
                      <span className="text-sm font-bold text-white">{listing.houseSpecs.maxGuests} Guests</span>
                    </div>
                    <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
                      <span className="block text-[11px] text-slate-400 font-medium">Living Area</span>
                      <span className="text-sm font-bold text-white">{listing.houseSpecs.sqft.toLocaleString()} sq.ft</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Features & Amenities */}
              <div>
                <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">Included Luxury Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(listing.carSpecs?.features || listing.houseSpecs?.amenities || []).map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 bg-slate-800/30 p-2.5 rounded-xl border border-slate-800 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add-on Concierge Services Selection */}
              {extraServices.length > 0 && (
                <div className="pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Enhance Stay with Concierge Services</span>
                    </h3>
                    <span className="text-[11px] text-slate-400">Optional Add-ons</span>
                  </div>

                  <div className="space-y-2">
                    {extraServices.map((srv) => {
                      const isSelected = selectedServiceIds.includes(srv.id);
                      return (
                        <div
                          key={srv.id}
                          onClick={() => toggleService(srv.id)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-amber-500/10 border-amber-500 text-white'
                              : 'bg-slate-800/40 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                              isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                            }`}>
                              {isSelected ? <Check className="w-4 h-4 stroke-[3]" /> : <Plus className="w-4 h-4" />}
                            </div>
                            <div>
                              <h4 className="text-xs font-bold">{srv.title}</h4>
                              <p className="text-[11px] text-slate-400 line-clamp-1">{srv.description}</p>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-bold text-amber-400">+{formatFRW(srv.price)}</span>
                            <span className="text-[10px] text-slate-400 block">{srv.priceUnit.replace('_', ' ')}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

            {/* Right 1 Col: Booking Sidebar Calculator */}
            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-6 sticky top-20 shadow-2xl">
              
              {/* Daily Rate Header */}
              <div className="flex items-baseline justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-2xl font-black text-amber-400">{formatFRW(listing.pricePerDay)}</span>
                  <span className="text-xs text-slate-400 font-medium"> / day</span>
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  Instant Confirmation
                </span>
              </div>

              {/* Date Inputs */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Select Rental Dates</span>
                </label>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Check-In / Start</span>
                    <input
                      type="date"
                      value={startDate}
                      min={formatDateStr(today)}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-transparent text-xs text-white font-semibold focus:outline-none mt-0.5"
                    />
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Check-Out / End</span>
                    <input
                      type="date"
                      value={endDate}
                      min={startDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full bg-transparent text-xs text-white font-semibold focus:outline-none mt-0.5"
                    />
                  </div>
                </div>
              </div>

              {/* Calculation Summary */}
              <div className="space-y-2 text-xs border-t border-slate-800/80 pt-4">
                <div className="flex justify-between text-slate-300">
                  <span>{formatFRW(listing.pricePerDay)} x {diffDays} Day(s)</span>
                  <span className="font-semibold text-white">{formatFRW(basePrice)}</span>
                </div>

                {activeExtraServicesList.map((srv) => (
                  <div key={srv.id} className="flex justify-between text-amber-300">
                    <span className="truncate pr-2">+ {srv.title}</span>
                    <span className="font-semibold shrink-0">
                      +{formatFRW(srv.priceUnit === 'per_day' ? srv.price * diffDays : srv.price)}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between text-slate-400">
                  <span>Service & Guarantee Fee (5%)</span>
                  <span>{formatFRW(serviceFee)}</span>
                </div>

                <div className="flex justify-between text-slate-400">
                  <span>Estimated Taxes & Levy (8%)</span>
                  <span>{formatFRW(tax)}</span>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white">Total Amount</span>
                  <span className="text-2xl font-black text-amber-400">{formatFRW(totalPrice)}</span>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleCheckoutClick}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold py-3.5 rounded-2xl text-sm uppercase tracking-wider transition-all shadow-xl shadow-amber-500/20 active:scale-[0.99] flex items-center justify-center space-x-2"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Book & Pay Securely</span>
              </button>

              <div className="text-[10px] text-slate-400 text-center space-y-1">
                <p className="flex items-center justify-center space-x-1">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>256-Bit Encrypted Payment Guarantee</span>
                </p>
                <p>Free Cancellation up to 48 hours prior to check-in.</p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
