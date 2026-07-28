import React, { useState, useEffect } from 'react';
import {
  Car, Home, Sparkles, Search, Filter, ShieldCheck, DollarSign,
  Star, ChevronRight, SlidersHorizontal, MapPin, CheckCircle2, Key
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ListingCard } from './components/ListingCard';
import { ListingDetailModal } from './components/ListingDetailModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { UserProfileView } from './components/UserProfileView';
import { ServicesSection } from './components/ServicesSection';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

import {
  INITIAL_LISTINGS, INITIAL_SERVICES, INITIAL_USERS, INITIAL_BOOKINGS
} from './data/mockData';
import {
  Listing, ExtraService, UserProfile, Booking, BookingServiceSelection, ListingType, ContactMessage
} from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

type SyncResource = 'listings' | 'services' | 'users' | 'bookings' | 'contactMessages';

const readFromStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
};

const syncToBackend = async (resource: SyncResource, data: unknown) => {
  try {
    await fetch(`${API_BASE_URL}/api/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resource, data })
    });
  } catch {
    // Ignore backend sync failures and keep the UI working with local storage.
  }
};

const loadFromBackend = async <T,>(resource: SyncResource, fallback: T): Promise<T> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/${resource === 'contactMessages' ? 'contact-messages' : resource}`);
    if (!response.ok) throw new Error('Backend unavailable');
    const data = await response.json();
    return Array.isArray(data) ? data as T : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  // Main Data States with LocalStorage backup and MySQL API fallback
  const [listings, setListings] = useState<Listing[]>(() => readFromStorage('autostay_listings', INITIAL_LISTINGS));

  const [services, setServices] = useState<ExtraService[]>(() => readFromStorage('autostay_services', INITIAL_SERVICES));

  const [users, setUsers] = useState<UserProfile[]>(() => readFromStorage('autostay_users', INITIAL_USERS));

  const [bookings, setBookings] = useState<Booking[]>(() => readFromStorage('autostay_bookings', INITIAL_BOOKINGS));

  // Current Logged-in User
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('autostay_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    const loadData = async () => {
      const [backendListings, backendServices, backendUsers, backendBookings] = await Promise.all([
        loadFromBackend<Listing[]>('listings', INITIAL_LISTINGS),
        loadFromBackend<ExtraService[]>('services', INITIAL_SERVICES),
        loadFromBackend<UserProfile[]>('users', INITIAL_USERS),
        loadFromBackend<Booking[]>('bookings', INITIAL_BOOKINGS)
      ]);

      if (backendListings.length) setListings(backendListings);
      if (backendServices.length) setServices(backendServices);
      if (backendUsers.length) setUsers(backendUsers);
      if (backendBookings.length) setBookings(backendBookings);
    };

    loadData();
  }, []);

  // Save to LocalStorage effects
  useEffect(() => {
    localStorage.setItem('autostay_listings', JSON.stringify(listings));
    void syncToBackend('listings', listings);
  }, [listings]);

  useEffect(() => {
    localStorage.setItem('autostay_services', JSON.stringify(services));
    void syncToBackend('services', services);
  }, [services]);

  useEffect(() => {
    localStorage.setItem('autostay_users', JSON.stringify(users));
    void syncToBackend('users', users);
  }, [users]);

  useEffect(() => {
    localStorage.setItem('autostay_bookings', JSON.stringify(bookings));
    void syncToBackend('bookings', bookings);
  }, [bookings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('autostay_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('autostay_current_user');
    }
  }, [currentUser]);

  // Navigation & Filter States
  const [activeTab, setActiveTab] = useState<'all' | 'cars' | 'houses' | 'services' | 'my-bookings' | 'admin'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [listingTypeFilter, setListingTypeFilter] = useState<'all' | 'car' | 'house'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [availableOnly, setAvailableOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'rating' | 'newest'>('newest');

  // Modals state
  const [selectedListingDetail, setSelectedListingDetail] = useState<Listing | null>(null);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Checkout Params state
  const [checkoutParams, setCheckoutParams] = useState<{
    startDate: string;
    endDate: string;
    selectedServices: BookingServiceSelection[];
  }>({
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    selectedServices: [],
  });

  // Sync navbar tab with category filter
  useEffect(() => {
    if (activeTab === 'cars') setListingTypeFilter('car');
    else if (activeTab === 'houses') setListingTypeFilter('house');
    else if (activeTab === 'all') setListingTypeFilter('all');
  }, [activeTab]);

  // Handlers for Add/Delete
  const handleAddListing = (newListing: Listing) => {
    setListings([newListing, ...listings]);
  };

  const handleDeleteListing = (listingId: string) => {
    if (confirm('Are you sure you want to delete this listing?')) {
      setListings(listings.filter((l) => l.id !== listingId));
    }
  };

  const handleAddService = (newService: ExtraService) => {
    setServices([newService, ...services]);
  };

  const handleDeleteService = (serviceId: string) => {
    if (confirm('Are you sure you want to remove this concierge service?')) {
      setServices(services.filter((s) => s.id !== serviceId));
    }
  };

  const handleCreateAccount = (newUser: UserProfile) => {
    setUsers([...users, newUser]);
  };

  const handleUpdateBookingStatus = (bookingId: string, newStatus: 'pending_payment' | 'confirmed' | 'active' | 'completed' | 'cancelled') => {
    setBookings(
      bookings.map((b) => (b.id === bookingId ? {
        ...b,
        status: newStatus,
        paymentConfirmed: newStatus !== 'pending_payment' ? true : b.paymentConfirmed,
        receiptPermitted: newStatus !== 'pending_payment' ? true : b.receiptPermitted,
      } : b))
    );
  };

  const handleApprovePayment = (bookingId: string) => {
    setBookings(
      bookings.map((b) =>
        b.id === bookingId
          ? { ...b, paymentConfirmed: true, receiptPermitted: true, status: 'confirmed' }
          : b
      )
    );
  };

  const handleSendMessageToAdmin = (subject: string, message: string) => {
    if (!currentUser) return;

    const newContact: ContactMessage = {
      id: `msg_${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.fullName,
      userEmail: currentUser.email,
      subject,
      message,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'unread',
    };

    const updatedUser: UserProfile = {
      ...currentUser,
      contactHistory: [newContact, ...(currentUser.contactHistory || [])],
    };

    setCurrentUser(updatedUser);
    setUsers(users.map((u) => (u.id === currentUser.id ? updatedUser : u)));
  };

  const handleSendReplyToUser = (userId: string, messageId: string, replyNote: string) => {
    setUsers(
      users.map((u) => {
        if (u.id === userId && u.contactHistory) {
          const updatedHistory = u.contactHistory.map((m) =>
            m.id === messageId ? { ...m, replyNote, status: 'replied' as const } : m
          );
          return { ...u, contactHistory: updatedHistory };
        }
        return u;
      })
    );

    // If currentUser is receiving the reply
    if (currentUser?.id === userId && currentUser.contactHistory) {
      setCurrentUser({
        ...currentUser,
        contactHistory: currentUser.contactHistory.map((m) =>
          m.id === messageId ? { ...m, replyNote, status: 'replied' as const } : m
        ),
      });
    }
  };

  const handleUpdateProfile = (updatedFields: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setUsers(users.map((u) => (u.id === currentUser.id ? updatedUser : u)));
  };

  const handleConfirmNewBooking = (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]);
  };

  const handleStartCheckout = (
    listing: Listing,
    startDate: string,
    endDate: string,
    selectedServices: BookingServiceSelection[]
  ) => {
    setCheckoutParams({ startDate, endDate, selectedServices });
    setSelectedListingDetail(null);
    setIsCheckoutModalOpen(true);
  };

  // Filter listings
  const filteredListings = listings
    .filter((l) => {
      const matchesType = listingTypeFilter === 'all' || l.type === listingTypeFilter;
      const matchesSearch =
        l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = l.pricePerDay <= maxPrice;
      const matchesAvailable = !availableOnly || l.isAvailable;
      return matchesType && matchesSearch && matchesPrice && matchesAvailable;
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc') return a.pricePerDay - b.pricePerDay;
      if (sortBy === 'price_desc') return b.pricePerDay - a.pricePerDay;
      if (sortBy === 'rating') return b.rating - a.rating;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">

      {/* Navigation Header */}
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          setActiveTab('all');
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main App Body */}
      <main className="flex-1">

        {/* VIEW 1: CATALOG LISTINGS (ALL / CARS / HOUSES) */}
        {(activeTab === 'all' || activeTab === 'cars' || activeTab === 'houses') && (
          <div className="space-y-10 pb-16">

            {/* Hero Banner Section */}
            <div className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-b border-slate-800/80 pt-10 pb-12 overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center">

                <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-md">
                  <Sparkles className="w-4 h-4" />
                  <span>The Premier Rental Marketplace</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight max-w-3xl mx-auto leading-tight">
                  Rent Exotic Supercars & Beachfront Estates
                </h1>

                <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                  Browse verified listings with high-resolution photos, instant availability, bespoke concierge services, and 256-bit secure reservation payments.
                </p>

                {/* Quick Credentials Info Box for testing */}
                <div className="inline-flex items-center space-x-3 bg-slate-900/90 border border-slate-800 rounded-2xl px-4 py-2 text-xs text-slate-300 shadow-xl">
                  <Key className="w-4 h-4 text-amber-400" />
                  <span>
                    Admin Credentials: <code className="text-amber-300 font-bold font-mono">admin</code> / <code className="text-amber-300 font-bold font-mono">admin@123</code>
                  </span>
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="text-amber-400 font-bold hover:underline uppercase text-[10px]"
                  >
                    Login
                  </button>
                </div>

                {/* Category Pills Switcher */}
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => { setActiveTab('all'); setListingTypeFilter('all'); }}
                    className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg ${listingTypeFilter === 'all'
                        ? 'bg-amber-500 text-slate-950 shadow-amber-500/20'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                      }`}
                  >
                    <span>All Luxury Items ({listings.length})</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('cars'); setListingTypeFilter('car'); }}
                    className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg ${listingTypeFilter === 'car'
                        ? 'bg-amber-500 text-slate-950 shadow-amber-500/20'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                      }`}
                  >
                    <Car className="w-4 h-4" />
                    <span>Luxury Cars ({listings.filter((l) => l.type === 'car').length})</span>
                  </button>

                  <button
                    onClick={() => { setActiveTab('houses'); setListingTypeFilter('house'); }}
                    className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all shadow-lg ${listingTypeFilter === 'house'
                        ? 'bg-amber-500 text-slate-950 shadow-amber-500/20'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                      }`}
                  >
                    <Home className="w-4 h-4" />
                    <span>Estates & Houses ({listings.filter((l) => l.type === 'house').length})</span>
                  </button>
                </div>

              </div>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl shadow-2xl flex flex-col lg:flex-row gap-4 items-center justify-between">

                {/* Search Bar */}
                <div className="relative w-full lg:w-96">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, brand, or location..."
                    className="w-full bg-slate-800 border border-slate-700/80 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>

                {/* Range Slider & Toggles */}
                <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">

                  {/* Max Price Slider */}
                  <div className="flex items-center space-x-3 bg-slate-800/80 px-3.5 py-2 rounded-2xl border border-slate-700/80 text-xs">
                    <span className="text-slate-400 font-semibold">Max Price:</span>
                    <span className="text-amber-400 font-bold font-mono">${maxPrice}</span>
                    <input
                      type="range"
                      min={300}
                      max={3500}
                      step={100}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="accent-amber-500 w-24 cursor-pointer"
                    />
                  </div>

                  {/* Available Toggle */}
                  <label className="flex items-center space-x-2 text-xs font-semibold text-slate-300 bg-slate-800/80 px-3.5 py-2 rounded-2xl border border-slate-700/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={availableOnly}
                      onChange={(e) => setAvailableOnly(e.target.checked)}
                      className="rounded accent-amber-500"
                    />
                    <span>Available Now Only</span>
                  </label>

                  {/* Sort Dropdown */}
                  <div className="flex items-center space-x-2 text-xs bg-slate-800/80 px-3.5 py-2 rounded-2xl border border-slate-700/80">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
                    >
                      <option value="newest" className="bg-slate-900">Newest First</option>
                      <option value="price_asc" className="bg-slate-900">Price: Low to High</option>
                      <option value="price_desc" className="bg-slate-900">Price: High to Low</option>
                      <option value="rating" className="bg-slate-900">Highest Rated</option>
                    </select>
                  </div>

                </div>

              </div>
            </div>

            {/* Listings Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {filteredListings.length === 0 ? (
                <div className="text-center py-20 bg-slate-900/50 border border-slate-800 rounded-3xl p-8 space-y-3">
                  <Search className="w-12 h-12 text-slate-600 mx-auto" />
                  <h3 className="text-lg font-bold text-white">No Rental Listings Match Your Filter</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Try adjusting your price slider or clearing search keywords to view all available cars and estates.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setMaxPrice(3500);
                      setAvailableOnly(false);
                      setListingTypeFilter('all');
                    }}
                    className="bg-amber-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredListings.map((listing) => (
                    <ListingCard
                      key={listing.id}
                      listing={listing}
                      onSelect={(l) => setSelectedListingDetail(l)}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW 2: EXTRA SERVICES */}
        {activeTab === 'services' && (
          <ServicesSection
            services={services}
            onSelectServiceToBook={(srv) => {
              if (listings.length > 0) {
                setSelectedListingDetail(listings[0]);
              }
            }}
            isSignedIn={!!currentUser}
            onOpenAuth={() => setIsAuthModalOpen(true)}
          />
        )}

        {/* VIEW 3: USER PROFILE & BOOKINGS */}
        {activeTab === 'my-bookings' && currentUser && (
          <UserProfileView
            user={currentUser}
            userBookings={bookings.filter((b) => b.userId === currentUser.id || b.userEmail === currentUser.email)}
            onSendMessageToAdmin={handleSendMessageToAdmin}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {/* VIEW 4: ADMIN DASHBOARD */}
        {activeTab === 'admin' && (
          <AdminDashboard
            listings={listings}
            services={services}
            users={users}
            bookings={bookings}
            onAddListing={handleAddListing}
            onUpdateListing={(l) => setListings(listings.map((item) => (item.id === l.id ? l : item)))}
            onDeleteListing={handleDeleteListing}
            onAddService={handleAddService}
            onDeleteService={handleDeleteService}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onApprovePayment={handleApprovePayment}
            onSendReplyToUser={handleSendReplyToUser}
          />
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* MODALS */}
      <ListingDetailModal
        listing={selectedListingDetail}
        isOpen={!!selectedListingDetail}
        onClose={() => setSelectedListingDetail(null)}
        extraServices={services}
        onStartCheckout={handleStartCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        listing={selectedListingDetail || listings[0]}
        startDate={checkoutParams.startDate}
        endDate={checkoutParams.endDate}
        selectedServices={checkoutParams.selectedServices}
        currentUser={currentUser}
        onConfirmBooking={handleConfirmNewBooking}
        onOpenAuth={() => {
          setIsCheckoutModalOpen(false);
          setIsAuthModalOpen(true);
        }}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          if (user.role === 'admin') {
            setActiveTab('admin');
          } else {
            setActiveTab('my-bookings');
          }
        }}
        usersList={users}
        onCreateAccount={handleCreateAccount}
      />

    </div>
  );
}
