import React, { useState } from 'react';
import {
  ShieldCheck, DollarSign, Calendar, Users, Car, Home, Sparkles, Plus,
  Download, Search, Filter, Eye, Trash2, Edit, CheckCircle2, AlertCircle,
  Clock, FileText, Phone, Mail, MapPin, X, MessageSquare, Send, Image as ImageIcon,
  Check, Lock
} from 'lucide-react';
import {
  Listing, ExtraService, UserProfile, Booking, ContactMessage, ListingType
} from '../types';
import { generateInvoicePDF } from '../utils/pdfGenerator';
import { PRESET_IMAGE_GALLERY } from '../data/mockData';
import { formatFRW } from '../utils/currency';

interface AdminDashboardProps {
  listings: Listing[];
  services: ExtraService[];
  users: UserProfile[];
  bookings: Booking[];
  onAddListing: (listing: Listing) => void;
  onUpdateListing: (listing: Listing) => void;
  onDeleteListing: (listingId: string) => void;
  onAddService: (service: ExtraService) => void;
  onDeleteService: (serviceId: string) => void;
  onUpdateBookingStatus: (bookingId: string, newStatus: 'pending_payment' | 'confirmed' | 'active' | 'completed' | 'cancelled') => void;
  onApprovePayment?: (bookingId: string) => void;
  onSendReplyToUser: (userId: string, messageId: string, replyNote: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  listings,
  services,
  users,
  bookings,
  onAddListing,
  onUpdateListing,
  onDeleteListing,
  onAddService,
  onDeleteService,
  onUpdateBookingStatus,
  onApprovePayment,
  onSendReplyToUser,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'users' | 'listings' | 'services'>('overview');

  // Search & Filter States
  const [bookingSearch, setBookingSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [userSearch, setUserSearch] = useState('');

  // Modals / Forms
  const [isAddListingOpen, setIsAddListingOpen] = useState(false);
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);
  const [selectedUserDetail, setSelectedUserDetail] = useState<UserProfile | null>(null);

  // New Listing Form State
  const [listingType, setListingType] = useState<ListingType>('car');
  const [listingTitle, setListingTitle] = useState('');
  const [listingDesc, setListingDesc] = useState('');
  const [listingPrice, setListingPrice] = useState<number>(350000);
  const [listingLocation, setListingLocation] = useState('Kigali City, Rwanda');
  const [imageUrls, setImageUrls] = useState<string[]>([
    'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200'
  ]);
  const [newImageInput, setNewImageInput] = useState('');

  // Car Specs state
  const [carBrand, setCarBrand] = useState('Porsche');
  const [carModel, setCarModel] = useState('911 Turbo S');
  const [carYear, setCarYear] = useState(2025);
  const [carTrans, setCarTrans] = useState<'Automatic' | 'Manual'>('Automatic');
  const [carSeats, setCarSeats] = useState(2);
  const [carFuel, setCarFuel] = useState<'Gasoline' | 'Electric' | 'Hybrid'>('Gasoline');

  // House Specs state
  const [houseType, setHouseType] = useState<'Villa' | 'Penthouse' | 'Chalet' | 'Mansion'>('Villa');
  const [bedrooms, setBedrooms] = useState(4);
  const [bathrooms, setBathrooms] = useState(4);
  const [maxGuests, setMaxGuests] = useState(8);
  const [sqft, setSqft] = useState(4800);

  // New Service Form State
  const [serviceTitle, setServiceTitle] = useState('');
  const [serviceDesc, setServiceDesc] = useState('');
  const [servicePrice, setServicePrice] = useState<number>(150000);
  const [serviceUnit, setServiceUnit] = useState<'per_day' | 'per_booking' | 'per_hour'>('per_day');
  const [serviceCategory, setServiceCategory] = useState('Transportation');
  const [serviceImg, setServiceImg] = useState('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800');

  // Contact reply state
  const [replyText, setReplyText] = useState('');
  const [activeReplyMsgId, setActiveReplyMsgId] = useState<string | null>(null);

  // Stats Calculations
  const totalEarnings = bookings.reduce((acc, b) => (b.status !== 'cancelled' ? acc + b.totalPrice : acc), 0);
  const totalBookingsCount = bookings.length;
  const activeRentalsCount = bookings.filter((b) => b.status === 'active' || b.status === 'confirmed').length;
  const pendingPaymentsCount = bookings.filter((b) => b.status === 'pending_payment' || !b.paymentConfirmed).length;
  const carBookingsRevenue = bookings.filter((b) => b.listingType === 'car' && b.status !== 'cancelled').reduce((acc, b) => acc + b.totalPrice, 0);
  const houseBookingsRevenue = bookings.filter((b) => b.listingType === 'house' && b.status !== 'cancelled').reduce((acc, b) => acc + b.totalPrice, 0);

  // Filtered Bookings
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.id.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.userName.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.itemTitle.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      (b.idNumber && b.idNumber.toLowerCase().includes(bookingSearch.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    return (
      u.fullName.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.username.toLowerCase().includes(userSearch.toLowerCase())
    );
  });

  const handleAddImageToListing = () => {
    if (newImageInput.trim()) {
      setImageUrls([...imageUrls, newImageInput.trim()]);
      setNewImageInput('');
    }
  };

  const handleSelectPresetImage = (url: string) => {
    if (!imageUrls.includes(url)) {
      setImageUrls([...imageUrls, url]);
    }
  };

  const handleRemoveImage = (idx: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== idx));
  };

  const handleCreateListingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!listingTitle) return;

    const newListing: Listing = {
      id: `list_${listingType}_${Date.now()}`,
      type: listingType,
      title: listingTitle,
      description: listingDesc || 'Luxury listing with world-class amenities in Rwanda.',
      pricePerDay: Number(listingPrice),
      location: listingLocation,
      images: imageUrls.length > 0 ? imageUrls : ['https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200'],
      isAvailable: true,
      rating: 5.0,
      reviewsCount: 1,
      createdAt: new Date().toISOString().split('T')[0],
      carSpecs: listingType === 'car' ? {
        brand: carBrand,
        model: carModel,
        year: Number(carYear),
        transmission: carTrans,
        seats: Number(carSeats),
        fuelType: carFuel,
        features: ['Bose Audio', 'GPS Navigation', 'Leather Seats', 'Sports Exhaust']
      } : undefined,
      houseSpecs: listingType === 'house' ? {
        propertyType: houseType,
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
        maxGuests: Number(maxGuests),
        sqft: Number(sqft),
        amenities: ['Private Pool', 'Oceanfront', 'Smart Home', 'High Speed Wifi', 'Security']
      } : undefined,
    };

    onAddListing(newListing);
    setIsAddListingOpen(false);
    // Reset form
    setListingTitle('');
    setListingDesc('');
  };

  const handleCreateServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceTitle) return;

    const newService: ExtraService = {
      id: `srv_${Date.now()}`,
      title: serviceTitle,
      description: serviceDesc || 'Bespoke concierge service tailored to your stay.',
      price: Number(servicePrice),
      priceUnit: serviceUnit,
      iconName: 'Sparkles',
      image: serviceImg || 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800',
      isAvailable: true,
      category: serviceCategory,
    };

    onAddService(newService);
    setIsAddServiceOpen(false);
    setServiceTitle('');
    setServiceDesc('');
  };

  const handleReplySubmit = (userId: string, msgId: string) => {
    if (!replyText.trim()) return;
    onSendReplyToUser(userId, msgId, replyText.trim());
    setReplyText('');
    setActiveReplyMsgId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Top Banner Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-amber-400">
            <ShieldCheck className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-widest">Admin Control Center</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Real-Time Rental Dashboard</h1>
          <p className="text-xs text-slate-400">
            Manage car & house listings, confirm user payments to grant PDF receipt permissions, add extra services, and view detailed user profiles.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setIsAddListingOpen(true)}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add Car or House</span>
          </button>
          <button
            onClick={() => setIsAddServiceOpen(true)}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Add Extra Service</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-800 space-x-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'overview' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Overview & Metrics
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap flex items-center space-x-1.5 ${
            activeTab === 'bookings' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <span>Bookings & PDF Receipts ({bookings.length})</span>
          {pendingPaymentsCount > 0 && (
            <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full">
              {pendingPaymentsCount} Pending
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'users' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          User Profiles & History ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('listings')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'listings' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Manage Listings ({listings.length})
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`pb-3 px-4 text-xs font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
            activeTab === 'services' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Manage Extra Services ({services.length})
        </button>
      </div>

      {/* TAB 1: OVERVIEW & METRICS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-xl flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Total Gross Revenue</span>
                <span className="text-2xl font-black text-amber-400 mt-1 block">
                  {formatFRW(totalEarnings)}
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold">Real-time FRW settlements</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-xl flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Total Reservations</span>
                <span className="text-3xl font-black text-white mt-1 block">{totalBookingsCount}</span>
                <span className="text-[10px] text-slate-400 font-semibold">Across all categories</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-xl flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Payment Approval</span>
                <span className="text-3xl font-black text-amber-400 mt-1 block">{pendingPaymentsCount}</span>
                <span className="text-[10px] text-amber-400 font-semibold">Awaiting admin verification</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-xl flex items-center justify-between">
              <div>
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Active Inventory</span>
                <span className="text-3xl font-black text-white mt-1 block">{listings.length}</span>
                <span className="text-[10px] text-slate-400 font-semibold">{listings.filter(l => l.type === 'car').length} Cars • {listings.filter(l => l.type === 'house').length} Houses</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center">
                <Home className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Revenue Category Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <Car className="w-5 h-5 text-amber-400" />
                <span>Cars vs Estates Revenue Breakdown (FRW)</span>
              </h3>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Luxury Cars Revenue</span>
                    <span className="text-amber-400">{formatFRW(carBookingsRevenue)}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500"
                      style={{ width: `${totalEarnings > 0 ? (carBookingsRevenue / totalEarnings) * 100 : 50}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Estates & Villas Revenue</span>
                    <span className="text-amber-400">{formatFRW(houseBookingsRevenue)}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                      style={{ width: `${totalEarnings > 0 ? (houseBookingsRevenue / totalEarnings) * 100 : 50}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Booking Activity Feed */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <h3 className="text-base font-bold text-white flex items-center justify-between">
                <span>Recent Reservation Requests</span>
                <button onClick={() => setActiveTab('bookings')} className="text-xs text-amber-400 hover:underline">View All</button>
              </h3>

              <div className="space-y-3">
                {bookings.slice(0, 3).map((b) => (
                  <div key={b.id} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white block">{b.userName}</span>
                      <span className="text-[11px] text-slate-400">{b.itemTitle}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-amber-400 block">{formatFRW(b.totalPrice)}</span>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        b.paymentConfirmed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {b.paymentConfirmed ? 'Paid & Permitted' : 'Pending Payment'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: BOOKINGS MANAGEMENT & PDF RECEIPT PERMISSION CONTROL */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
                placeholder="Search user, ID number, invoice ID..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-xs text-white rounded-xl px-3 py-2 focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending_payment">Pending Payment</option>
                <option value="confirmed">Confirmed</option>
                <option value="active">Active Rental</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Bookings Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Invoice & Customer</th>
                    <th className="p-4">ID Number</th>
                    <th className="p-4">Rented Listing</th>
                    <th className="p-4">Dates & Duration</th>
                    <th className="p-4">Total Price (FRW)</th>
                    <th className="p-4">Payment Approval</th>
                    <th className="p-4 text-right">PDF Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-4">
                        <span className="font-mono font-bold text-amber-400 block">{b.id}</span>
                        <span className="font-bold text-white text-sm">{b.userName}</span>
                        <span className="block text-[10px] text-slate-400">{b.userEmail} • {b.userPhone}</span>
                      </td>

                      <td className="p-4 font-mono text-slate-200">
                        {b.idNumber || b.userProfile?.idNumber || 'N/A'}
                      </td>

                      <td className="p-4 max-w-xs">
                        <span className="font-bold text-slate-100 line-clamp-1">{b.itemTitle}</span>
                        <span className="text-[10px] text-slate-400 uppercase">{b.listingType} • {b.location}</span>
                      </td>

                      <td className="p-4">
                        <span className="font-semibold">{b.startDate} to {b.endDate}</span>
                        <span className="block text-[10px] text-amber-300 font-bold">{b.totalDays} Day(s)</span>
                      </td>

                      <td className="p-4">
                        <span className="font-extrabold text-amber-400 text-sm">
                          {formatFRW(b.totalPrice)}
                        </span>
                        <span className="block text-[10px] text-slate-400">Card / ID ({b.paymentLast4})</span>
                      </td>

                      <td className="p-4">
                        {(!b.paymentConfirmed || b.status === 'pending_payment') ? (
                          <button
                            onClick={() => {
                              if (onApprovePayment) {
                                onApprovePayment(b.id);
                              } else {
                                onUpdateBookingStatus(b.id, 'confirmed');
                              }
                            }}
                            className="inline-flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3 py-1.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all"
                          >
                            <Check className="w-4 h-4 stroke-[3]" />
                            <span>Confirm Payment</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center space-x-1 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Payment Approved</span>
                          </span>
                        )}
                      </td>

                      <td className="p-4 text-right">
                        <button
                          onClick={() => generateInvoicePDF(b)}
                          className="inline-flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-1.5 rounded-xl font-extrabold text-[11px] shadow-md transition-all"
                          title="Generate official PDF receipt for user"
                        >
                          <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Generate Receipt</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: USER PROFILES & CONTACT HISTORY */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search registered user name or email..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredUsers.map((u) => {
              const uBookings = bookings.filter((b) => b.userId === u.id || b.userEmail === u.email);
              return (
                <div key={u.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      {/* Avatar initial rendering - no broken auto image */}
                      <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-amber-400/50 flex items-center justify-center font-bold text-amber-400 text-lg">
                        {u.fullName ? u.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'US'}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{u.fullName}</h3>
                        <span className="text-xs text-slate-400">{u.email}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold uppercase">
                      {u.role}
                    </span>
                  </div>

                  {/* Profile Specs */}
                  <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950 p-3 rounded-2xl border border-slate-800">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">Phone</span>
                      <span className="font-semibold text-slate-200">{u.phone || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">ID Number</span>
                      <span className="font-semibold text-amber-300">{u.idNumber || u.driverLicense || 'N/A'}</span>
                    </div>
                  </div>

                  {/* User Bookings Summary */}
                  <div>
                    <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                      User Bookings ({uBookings.length})
                    </span>
                    {uBookings.length === 0 ? (
                      <p className="text-xs text-slate-500">No active bookings yet.</p>
                    ) : (
                      <div className="space-y-1.5 max-h-36 overflow-y-auto">
                        {uBookings.map((ub) => (
                          <div key={ub.id} className="p-2 rounded-xl bg-slate-800/60 border border-slate-700/60 flex justify-between text-xs items-center">
                            <span className="font-semibold text-slate-200 truncate pr-2">{ub.itemTitle}</span>
                            <span className="font-bold text-amber-400 shrink-0">{formatFRW(ub.totalPrice)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Contact History */}
                  {u.contactHistory && u.contactHistory.length > 0 && (
                    <div className="pt-3 border-t border-slate-800">
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-2">
                        Contact Message History ({u.contactHistory.length})
                      </span>
                      {u.contactHistory.map((msg) => (
                        <div key={msg.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1 mb-2">
                          <div className="flex justify-between text-[11px] text-slate-400">
                            <span className="font-bold text-amber-300">{msg.subject}</span>
                            <span>{msg.date}</span>
                          </div>
                          <p className="text-slate-300">{msg.message}</p>

                          {msg.replyNote && (
                            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-300 text-[11px] mt-1">
                              <strong>Admin Reply:</strong> {msg.replyNote}
                            </div>
                          )}

                          {!msg.replyNote && (
                            <div className="pt-2">
                              {activeReplyMsgId === msg.id ? (
                                <div className="space-y-2">
                                  <input
                                    type="text"
                                    value={replyText}
                                    onChange={(e) => setReplyText(e.target.value)}
                                    placeholder="Type admin response note..."
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs text-white"
                                  />
                                  <div className="flex space-x-2">
                                    <button
                                      onClick={() => handleReplySubmit(u.id, msg.id)}
                                      className="bg-amber-500 text-slate-950 font-bold px-3 py-1 rounded-lg text-xs"
                                    >
                                      Send Reply
                                    </button>
                                    <button
                                      onClick={() => setActiveReplyMsgId(null)}
                                      className="text-slate-400 hover:text-white text-xs"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setActiveReplyMsgId(msg.id)}
                                  className="text-[10px] font-bold text-amber-400 hover:underline uppercase"
                                >
                                  + Send Reply Note
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: MANAGE CARS & HOUSES LISTINGS */}
      {activeTab === 'listings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <h2 className="text-base font-bold text-white">All Active Cars & House Listings</h2>
            <button
              onClick={() => setIsAddListingOpen(true)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add New Listing</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((l) => (
              <div key={l.id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between">
                <div className="relative aspect-video">
                  <img src={l.images[0]} alt={l.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-800 uppercase">
                    {l.type}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-bold text-white text-base line-clamp-1">{l.title}</h3>
                    <p className="text-xs text-slate-400">{l.location} • {formatFRW(l.pricePerDay)}/day</p>
                    <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">{l.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                    <span className="text-[10px] font-bold text-emerald-400">
                      {l.images.length} High-Res Images Uploaded
                    </span>
                    <button
                      onClick={() => onDeleteListing(l.id)}
                      className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                      title="Delete Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: MANAGE SERVICES */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <h2 className="text-base font-bold text-white">Concierge Services Catalog</h2>
            <button
              onClick={() => setIsAddServiceOpen(true)}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-4 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Extra Service</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3 flex flex-col justify-between">
                <div className="flex items-start space-x-3">
                  <img src={s.image} alt={s.title} className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                  <div>
                    <h3 className="font-bold text-white text-sm">{s.title}</h3>
                    <span className="text-[10px] text-amber-400 uppercase font-semibold">{s.category}</span>
                    <p className="text-xs font-bold text-white mt-1">{formatFRW(s.price)} / {s.priceUnit.replace('_', ' ')}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2">{s.description}</p>
                <div className="pt-2 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={() => onDeleteService(s.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADD NEW LISTING MODAL WITH MULTIPLE IMAGE UPLOAD / SELECTOR */}
      {isAddListingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 text-white my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold flex items-center space-x-2">
                <Plus className="w-5 h-5 text-amber-400" />
                <span>Add New Luxury Rental Listing</span>
              </h3>
              <button onClick={() => setIsAddListingOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateListingSubmit} className="space-y-4">
              
              {/* Type Switch */}
              <div className="flex space-x-2 bg-slate-950 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setListingType('car')}
                  className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${
                    listingType === 'car' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'
                  }`}
                >
                  Luxury Car
                </button>
                <button
                  type="button"
                  onClick={() => setListingType('house')}
                  className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${
                    listingType === 'house' ? 'bg-amber-500 text-slate-950' : 'text-slate-400'
                  }`}
                >
                  Estate / Villa / House
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Listing Title *</label>
                <input
                  type="text"
                  required
                  value={listingTitle}
                  onChange={(e) => setListingTitle(e.target.value)}
                  placeholder={listingType === 'car' ? 'e.g. Porsche 911 GT3 RS 2025' : 'e.g. Sunset Villa Oceanfront Residence'}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Daily Rate (FRW/day) *</label>
                  <input
                    type="number"
                    required
                    value={listingPrice}
                    onChange={(e) => setListingPrice(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={listingLocation}
                    onChange={(e) => setListingLocation(e.target.value)}
                    placeholder="Kigali City, Rwanda"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Multiple High-Res Images Upload Section */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <label className="block text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1">
                  <ImageIcon className="w-4 h-4" />
                  <span>Multiple High-Resolution Listing Photos</span>
                </label>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newImageInput}
                    onChange={(e) => setNewImageInput(e.target.value)}
                    placeholder="Paste image URL (https://...)"
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageToListing}
                    className="bg-amber-500 text-slate-950 font-bold px-3 py-2 rounded-xl text-xs"
                  >
                    Add URL
                  </button>
                </div>

                {/* Quick Presets Picker */}
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block mb-1">
                    Or Quick Select Preset Luxury Photos:
                  </span>
                  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {(listingType === 'car' ? PRESET_IMAGE_GALLERY.cars : PRESET_IMAGE_GALLERY.houses).map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectPresetImage(preset.url)}
                        className="w-16 h-12 rounded-lg overflow-hidden border border-slate-700 shrink-0 hover:border-amber-400 transition-colors relative"
                      >
                        <img src={preset.url} alt={preset.title} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Current Selected Images */}
                <div className="flex gap-2 overflow-x-auto pt-2">
                  {imageUrls.map((url, idx) => (
                    <div key={idx} className="relative w-20 h-16 rounded-xl overflow-hidden border border-amber-500/50 shrink-0">
                      <img src={url} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-1 right-1 bg-rose-500 text-white rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Listing Description</label>
                <textarea
                  rows={3}
                  value={listingDesc}
                  onChange={(e) => setListingDesc(e.target.value)}
                  placeholder="Describe key features, performance, view, interior details..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-lg"
              >
                Publish New Listing
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD NEW SERVICE MODAL */}
      {isAddServiceOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 text-white my-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Add Extra Concierge Service</span>
              </h3>
              <button onClick={() => setIsAddServiceOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateServiceSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={serviceTitle}
                  onChange={(e) => setServiceTitle(e.target.value)}
                  placeholder="e.g. Professional Photography & Drone Tour"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Price (FRW) *</label>
                  <input
                    type="number"
                    required
                    value={servicePrice}
                    onChange={(e) => setServicePrice(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Pricing Unit *</label>
                  <select
                    value={serviceUnit}
                    onChange={(e) => setServiceUnit(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white"
                  >
                    <option value="per_day">Per Day</option>
                    <option value="per_booking">Per Booking</option>
                    <option value="per_hour">Per Hour</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                <input
                  type="text"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value)}
                  placeholder="e.g. Experiences or Hospitality"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Service Description</label>
                <textarea
                  rows={2}
                  value={serviceDesc}
                  onChange={(e) => setServiceDesc(e.target.value)}
                  placeholder="Describe what is included in this service..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-lg"
              >
                Publish Concierge Service
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

