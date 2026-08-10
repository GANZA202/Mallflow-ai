import React, { useState, useEffect } from 'react';
import { 
  HeartHandshake, Search, Award, Star, CreditCard, 
  ShoppingBag, Sparkles, QrCode, Check, Plus, UserPlus 
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { mockCustomers } from '../../data/mockData';
import { Customer } from '../../types';
import { Modal } from '../common/Modal';
import { SupabaseDataService } from '../../services/supabaseService';

export const CustomersView: React.FC = () => {
  const { t } = useI18n();
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+250 788 ');
  const [tier, setTier] = useState<Customer['tier']>('Gold VIP');
  const [totalSpentUSD, setTotalSpentUSD] = useState<number>(3500);
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(850);
  const [favoriteCategory, setFavoriteCategory] = useState('Luxury Fashion');

  useEffect(() => {
    SupabaseDataService.getCustomers().then(res => setCustomers(res));
  }, []);

  const handleCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newCust = await SupabaseDataService.addCustomer({
      name,
      email,
      phone,
      tier,
      totalSpentUSD,
      loyaltyPoints,
      favoriteCategory,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&q=80&w=200`,
      visitsCount: 1,
      lastVisit: new Date().toISOString().split('T')[0]
    });

    setCustomers(prev => [newCust, ...prev]);
    setIsAddModalOpen(false);
    setLoading(false);
    
    // Reset form
    setName('');
    setEmail('');
  };

  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.tier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {t('nav.customers')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            MallFlow VIP Loyalty Program, concierge lounge access passes, and customer lifetime expenditure.
          </p>
        </div>

        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <UserPlus className="w-4 h-4" />
          <span>Register VIP Client</span>
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search VIP customer by name, tier..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
          />
        </div>
      </div>

      {/* CUSTOMER CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cust) => (
          <div
            key={cust.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient Gold Glow for Platinum/Gold VIP */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/10 to-transparent blur-xl" />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={cust.avatar}
                    alt={cust.name}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-amber-500/30"
                  />
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">{cust.name}</h3>
                    <span className="text-[10px] text-slate-400">{cust.email}</span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/30 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-500" />
                  {cust.tier}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block">Total Spent:</span>
                  <span className="font-extrabold text-teal-500">${cust.totalSpentUSD.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Loyalty Points:</span>
                  <span className="font-extrabold text-blue-500">{cust.loyaltyPoints.toLocaleString()} pts</span>
                </div>
              </div>

              <div className="space-y-1 mt-3 text-xs text-slate-500 dark:text-slate-400">
                <div><strong>Favorite Category:</strong> {cust.favoriteCategory}</div>
                <div><strong>Visits Recorded:</strong> {cust.visitsCount} times</div>
                <div><strong>Last Visit:</strong> {cust.lastVisit}</div>
              </div>
            </div>

            <button 
              onClick={() => alert(`Concierge Pass generated for ${cust.name}`)}
              className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <QrCode className="w-4 h-4 text-amber-500" />
              <span>Show VIP Lounge Pass</span>
            </button>
          </div>
        ))}
      </div>

      {/* REGISTER VIP CLIENT MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New VIP Client / Customer"
      >
        <form onSubmit={handleCreateCustomer} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Full Client Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Marie Claire Uwase"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="client@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Phone Number
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                VIP Loyalty Tier
              </label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Gold VIP">Gold VIP</option>
                <option value="Platinum VIP">Platinum VIP</option>
                <option value="Diamond VIP">Diamond VIP</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Favorite Shopping Category
              </label>
              <select
                value={favoriteCategory}
                onChange={(e) => setFavoriteCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Luxury Fashion">Luxury Fashion</option>
                <option value="Electronics & Tech">Electronics & Tech</option>
                <option value="Gourmet Dining">Gourmet Dining</option>
                <option value="Jewelry & Watches">Jewelry & Watches</option>
                <option value="Supermarket">Supermarket</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Initial Total Spent ($ USD)
              </label>
              <input
                type="number"
                value={totalSpentUSD}
                onChange={(e) => setTotalSpentUSD(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Initial Loyalty Points
              </label>
              <input
                type="number"
                value={loyaltyPoints}
                onChange={(e) => setLoyaltyPoints(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-500/20"
            >
              {loading ? 'Saving Client...' : 'Register VIP Client'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
