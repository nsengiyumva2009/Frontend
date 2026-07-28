import React from 'react';
import { Car, ShieldCheck, CreditCard, Lock, Award, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-lg font-black text-white tracking-tight">AUTOSTAY</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ultra-luxury vehicle fleet and cliffside villa rentals with bespoke concierge experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-amber-400">Inventory</h4>
            <ul className="space-y-1.5 text-slate-300">
              <li>Luxury Sports & Convertible Cars</li>
              <li>Oceanfront Estates & Chalets</li>
              <li>VIP Chauffeur & Jet Transfers</li>
              <li>Michelin Chef Dining</li>
            </ul>
          </div>

          {/* Trust & Guarantees */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-amber-400">Security & Guarantees</h4>
            <div className="space-y-1 text-slate-300">
              <p className="flex items-center space-x-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>256-Bit Bank Grade SSL Gateway</span>
              </p>
              <p className="flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Comprehensive Insurance Coverage</span>
              </p>
              <p className="flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Verified Cleanliness & Service Stamp</span>
              </p>
            </div>
          </div>

          {/* Admin Demo Info */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-xs space-y-1">
            <h4 className="font-bold uppercase tracking-wider text-amber-400">Admin Portal</h4>
            <p className="text-slate-300 text-[11px]">
              Admin login available via the Sign In modal.
            </p>
            <p className="font-mono text-amber-300 text-[10px] pt-1">
              User: admin | Pass: admin@123
            </p>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 space-y-2 sm:space-y-0">
          <p>© {new Date().getFullYear()} AutoStay Inc. All Rights Reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Crafted with precision for luxury rental experiences</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
