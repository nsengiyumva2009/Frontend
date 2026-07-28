import React from 'react';
import { Car, Home, Star, MapPin, Users, Fuel, Gauge, BedDouble, Bath, Sparkles, ShieldCheck } from 'lucide-react';
import { Listing } from '../types';
import { formatFRW } from '../utils/currency';

interface ListingCardProps {
  listing: Listing;
  onSelect: (listing: Listing) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, onSelect }) => {
  const primaryImage = listing.images && listing.images.length > 0
    ? listing.images[0]
    : 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800';

  return (
    <div
      onClick={() => onSelect(listing)}
      className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
    >
      {/* Image Thumbnail Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
        <img
          src={primaryImage}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

        {/* Type Badge Top Left */}
        <div className="absolute top-3 left-3 flex items-center space-x-1.5 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-amber-400 border border-slate-700/80 shadow-md">
          {listing.type === 'car' ? (
            <>
              <Car className="w-3.5 h-3.5 text-amber-400" />
              <span>Luxury Vehicle</span>
            </>
          ) : (
            <>
              <Home className="w-3.5 h-3.5 text-amber-400" />
              <span>Estate / Villa</span>
            </>
          )}
        </div>

        {/* Availability Badge Top Right */}
        <div className="absolute top-3 right-3">
          {listing.isAvailable ? (
            <span className="inline-flex items-center space-x-1 bg-emerald-500/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>Available Now</span>
            </span>
          ) : (
            <span className="inline-flex items-center space-x-1 bg-slate-800/90 text-slate-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              <span>Booked Out</span>
            </span>
          )}
        </div>

        {/* Rating Bottom Right */}
        <div className="absolute bottom-3 right-3 flex items-center space-x-1 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800 text-xs font-bold text-amber-300">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{listing.rating.toFixed(2)}</span>
          <span className="text-[10px] text-slate-400">({listing.reviewsCount})</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Location */}
          <div className="flex items-center space-x-1 text-slate-400 text-xs mb-1">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">{listing.location}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-amber-400 transition-colors line-clamp-1 mb-2">
            {listing.title}
          </h3>

          {/* Specifications Chips */}
          <div className="flex flex-wrap gap-1.5 my-3">
            {listing.type === 'car' && listing.carSpecs && (
              <>
                <span className="inline-flex items-center space-x-1 bg-slate-800/80 text-slate-300 text-[11px] px-2.5 py-1 rounded-lg border border-slate-700/60">
                  <Gauge className="w-3 h-3 text-amber-400" />
                  <span>{listing.carSpecs.transmission}</span>
                </span>
                <span className="inline-flex items-center space-x-1 bg-slate-800/80 text-slate-300 text-[11px] px-2.5 py-1 rounded-lg border border-slate-700/60">
                  <Fuel className="w-3 h-3 text-amber-400" />
                  <span>{listing.carSpecs.fuelType}</span>
                </span>
                <span className="inline-flex items-center space-x-1 bg-slate-800/80 text-slate-300 text-[11px] px-2.5 py-1 rounded-lg border border-slate-700/60">
                  <Users className="w-3 h-3 text-amber-400" />
                  <span>{listing.carSpecs.seats} Seats</span>
                </span>
              </>
            )}

            {listing.type === 'house' && listing.houseSpecs && (
              <>
                <span className="inline-flex items-center space-x-1 bg-slate-800/80 text-slate-300 text-[11px] px-2.5 py-1 rounded-lg border border-slate-700/60">
                  <BedDouble className="w-3 h-3 text-amber-400" />
                  <span>{listing.houseSpecs.bedrooms} Beds</span>
                </span>
                <span className="inline-flex items-center space-x-1 bg-slate-800/80 text-slate-300 text-[11px] px-2.5 py-1 rounded-lg border border-slate-700/60">
                  <Bath className="w-3 h-3 text-amber-400" />
                  <span>{listing.houseSpecs.bathrooms} Baths</span>
                </span>
                <span className="inline-flex items-center space-x-1 bg-slate-800/80 text-slate-300 text-[11px] px-2.5 py-1 rounded-lg border border-slate-700/60">
                  <Users className="w-3 h-3 text-amber-400" />
                  <span>Max {listing.houseSpecs.maxGuests} Guests</span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Footer Price & Action CTA */}
        <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between mt-auto">
          <div>
            <span className="text-xl font-black text-amber-400">{formatFRW(listing.pricePerDay)}</span>
            <span className="text-xs text-slate-400 font-medium"> / day</span>
          </div>

          <button className="flex items-center space-x-1.5 bg-slate-800 group-hover:bg-amber-500 group-hover:text-slate-950 text-slate-200 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-md">
            <span>Book Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
