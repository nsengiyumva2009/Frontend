import React from 'react';
import { ExtraService } from '../types';
import { Sparkles, UserCheck, Shield, Award, Anchor, Plus, Check } from 'lucide-react';
import { formatFRW } from '../utils/currency';

interface ServicesSectionProps {
  services: ExtraService[];
  onSelectServiceToBook: (service: ExtraService) => void;
  isSignedIn: boolean;
  onOpenAuth: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectServiceToBook,
  isSignedIn,
  onOpenAuth,
}) => {
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className="w-5 h-5 text-amber-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-400" />;
      case 'Award':
        return <Award className="w-5 h-5 text-amber-400" />;
      case 'Shield':
        return <Shield className="w-5 h-5 text-amber-400" />;
      case 'Anchor':
        return <Anchor className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-4 h-4" />
          <span>VIP Concierge Add-ons</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
          Bespoke Services for Your Stay
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Enhance your luxury car or estate rental with private chefs, professional chauffeurs, daily housekeeping, and airport VIP transfers.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 transition-all flex flex-col justify-between group"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
              <img
                src={srv.image}
                alt={srv.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-amber-400 border border-slate-800 uppercase tracking-wider">
                {srv.category}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-xl bg-slate-800 border border-slate-700">
                    {getIconComponent(srv.iconName)}
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                    {srv.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{srv.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-xl font-black text-amber-400">{formatFRW(srv.price)}</span>
                  <span className="text-xs text-slate-400 font-medium"> / {srv.priceUnit.replace('_', ' ')}</span>
                </div>

                {isSignedIn ? (
                  <button
                    onClick={() => onSelectServiceToBook(srv)}
                    className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Book Service</span>
                  </button>
                ) : (
                  <button
                    onClick={onOpenAuth}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                  >
                    Sign In to Book
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
