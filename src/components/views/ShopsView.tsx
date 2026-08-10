import React, { useState, useEffect } from 'react';
import { 
  Store, Search, Filter, Plus, Grid, List, Edit2, Trash2, 
  ExternalLink, CheckCircle2, AlertTriangle, Clock, MapPin, 
  DollarSign, Star, Zap, Phone, Mail, ChevronRight, X 
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { mockShops } from '../../data/mockData';
import { Shop, ShopStatus, ShopCategory, FloorLevel } from '../../types';
import { Modal } from '../common/Modal';
import { SupabaseDataService } from '../../services/supabaseService';

export const ShopsView: React.FC = () => {
  const { t } = useI18n();
  const [shops, setShops] = useState<Shop[]>(mockShops);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchShops = async () => {
      setLoading(true);
      const data = await SupabaseDataService.getShops();
      if (isMounted) {
        setShops(data);
        setLoading(false);
      }
    };
    fetchShops();
    return () => { isMounted = false; };
  }, []);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [shopToEdit, setShopToEdit] = useState<Shop | null>(null);

  // Form State for Add/Edit
  const [formData, setFormData] = useState({
    shopNumber: 'G-105',
    name: '',
    category: 'Fashion & Apparel' as ShopCategory,
    floor: 'Ground Floor' as FloorLevel,
    areaSqFt: 2500,
    monthlyRentUSD: 15000,
    status: 'Active' as ShopStatus,
    tenantName: '',
    tenantEmail: '',
    tenantPhone: '',
  });

  // Filtered Shops
  const filteredShops = shops.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.shopNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.tenantName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === 'All' || s.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesCat && matchesStatus;
  });

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newShopData = {
      shopNumber: formData.shopNumber,
      name: formData.name || 'New Retail Unit',
      category: formData.category,
      floor: formData.floor,
      areaSqFt: Number(formData.areaSqFt),
      monthlyRentUSD: Number(formData.monthlyRentUSD),
      status: formData.status,
      tenantName: formData.tenantName || 'Unassigned Tenant',
      tenantEmail: formData.tenantEmail || 'tenant@mall.com',
      tenantPhone: formData.tenantPhone || '+250 788 000 000',
      leaseStartDate: '2026-08-01',
      leaseEndDate: '2029-07-31',
      monthlySalesUSD: 85000,
      footfallMonthly: 18000,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      posIntegrated: true,
    };
    const created = await SupabaseDataService.addShop(newShopData);
    setShops([created, ...shops]);
    setIsAddModalOpen(false);
  };

  const handleDeleteShop = (id: string) => {
    if (confirm('Are you sure you want to remove this shop unit?')) {
      setShops(shops.filter(s => s.id !== id));
      if (selectedShop?.id === id) setSelectedShop(null);
    }
  };

  const getStatusBadge = (status: ShopStatus) => {
    switch (status) {
      case 'Active':
        return <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-[10px] font-bold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Active</span>;
      case 'Pending Renewal':
        return <span className="px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800 text-[10px] font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> Pending Renewal</span>;
      case 'Vacant':
        return <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 text-[10px] font-bold flex items-center gap-1"><Store className="w-3 h-3" /> Vacant</span>;
      case 'Under Maintenance':
        return <span className="px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 text-[10px] font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Maintenance</span>;
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {t('nav.shops')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage 240 leasable shop units, floor distribution, and tenant performance.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Shop Unit</span>
        </button>
      </div>

      {/* FILTER & VIEW TOGGLE STRIP */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by shop name, code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        {/* Dropdown Filters & Grid/Table Toggle */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Fashion & Apparel">Fashion & Apparel</option>
            <option value="Electronics & Tech">Electronics & Tech</option>
            <option value="Beauty & Wellness">Beauty & Wellness</option>
            <option value="Dining & Cafes">Dining & Cafes</option>
            <option value="Supermarket">Supermarket</option>
            <option value="Jewelry & Luxury">Jewelry & Luxury</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending Renewal">Pending Renewal</option>
            <option value="Vacant">Vacant</option>
            <option value="Under Maintenance">Under Maintenance</option>
          </select>

          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 ml-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow' : 'text-slate-400'}`}
              title="Grid Cards View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow' : 'text-slate-400'}`}
              title="Data Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* GRID VIEW */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredShops.map((shop) => (
            <div
              key={shop.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-200 overflow-hidden group flex flex-col justify-between"
            >
              <div>
                {/* Shop Banner Image */}
                <div className="relative h-44 overflow-hidden bg-slate-800">
                  <img
                    src={shop.image}
                    alt={shop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-white font-mono text-xs font-bold border border-slate-700">
                    {shop.shopNumber}
                  </span>

                  <div className="absolute top-3 right-3">
                    {getStatusBadge(shop.status)}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="text-xs font-medium text-slate-200">{shop.floor}</span>
                    <span className="text-xs font-bold text-teal-300">${shop.monthlyRentUSD.toLocaleString()}/mo</span>
                  </div>
                </div>

                {/* Shop Body Info */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-blue-500 transition-colors">
                      {shop.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{shop.category}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Tenant:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block">{shop.tenantName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Area:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{shop.areaSqFt} sq ft</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
                <button
                  onClick={() => setSelectedShop(shop)}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  <span>Details & Map</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => { setShopToEdit(shop); setIsEditModalOpen(true); }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteShop(shop.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-3.5">Unit #</th>
                  <th className="p-3.5">Shop Name</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Floor Level</th>
                  <th className="p-3.5">Monthly Rent</th>
                  <th className="p-3.5">Tenant</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredShops.map((shop) => (
                  <tr key={shop.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-blue-600 dark:text-blue-400">{shop.shopNumber}</td>
                    <td className="p-3.5 font-semibold text-slate-900 dark:text-slate-100">{shop.name}</td>
                    <td className="p-3.5 text-slate-500">{shop.category}</td>
                    <td className="p-3.5 text-slate-500">{shop.floor}</td>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-slate-100">${shop.monthlyRentUSD.toLocaleString()}</td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-300">{shop.tenantName}</td>
                    <td className="p-3.5">{getStatusBadge(shop.status)}</td>
                    <td className="p-3.5 text-right space-x-1">
                      <button
                        onClick={() => setSelectedShop(shop)}
                        className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold text-[11px]"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteShop(shop.id)}
                        className="p-1 rounded text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SHOP DETAILS DRAWER / MODAL */}
      {selectedShop && (
        <Modal
          isOpen={!!selectedShop}
          onClose={() => setSelectedShop(null)}
          title={`${selectedShop.shopNumber} - ${selectedShop.name}`}
          subtitle={selectedShop.category}
        >
          <div className="space-y-6 text-left">
            <div className="h-48 rounded-2xl overflow-hidden relative">
              <img src={selectedShop.image} alt={selectedShop.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3">{getStatusBadge(selectedShop.status)}</div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Monthly Rent</span>
                <div className="text-base font-extrabold text-blue-600">${selectedShop.monthlyRentUSD.toLocaleString()}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Floor Area</span>
                <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">{selectedShop.areaSqFt} sq ft</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Est. Monthly GMV</span>
                <div className="text-base font-extrabold text-teal-500">${selectedShop.monthlySalesUSD.toLocaleString()}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Footfall</span>
                <div className="text-base font-extrabold text-amber-500">{selectedShop.footfallMonthly.toLocaleString()}</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-2">
              <h4 className="font-bold text-xs uppercase text-slate-400">Assigned Tenant Information</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div><strong>Company:</strong> {selectedShop.tenantName}</div>
                <div><strong>Email:</strong> {selectedShop.tenantEmail}</div>
                <div><strong>Phone:</strong> {selectedShop.tenantPhone}</div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedShop(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs"
              >
                Close Window
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ADD SHOP MODAL */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Add Leasable Shop Unit"
          subtitle="Configure new retail lot parameters"
        >
          <form onSubmit={handleAddSubmit} className="space-y-4 text-left">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Unit Number</label>
                <input
                  type="text"
                  value={formData.shopNumber}
                  onChange={(e) => setFormData({ ...formData, shopNumber: e.target.value })}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Store / Brand Name</label>
                <input
                  type="text"
                  placeholder="e.g. Adidas Outlet"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as ShopCategory })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border"
                >
                  <option value="Fashion & Apparel">Fashion & Apparel</option>
                  <option value="Electronics & Tech">Electronics & Tech</option>
                  <option value="Beauty & Wellness">Beauty & Wellness</option>
                  <option value="Dining & Cafes">Dining & Cafes</option>
                  <option value="Supermarket">Supermarket</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Floor Level</label>
                <select
                  value={formData.floor}
                  onChange={(e) => setFormData({ ...formData, floor: e.target.value as FloorLevel })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border"
                >
                  <option value="Ground Floor">Ground Floor</option>
                  <option value="Level 1">Level 1</option>
                  <option value="Level 2">Level 2</option>
                  <option value="Level 3">Level 3</option>
                  <option value="Food Court">Food Court</option>
                  <option value="Luxury Wing">Luxury Wing</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Monthly Rent (USD)</label>
                <input
                  type="number"
                  value={formData.monthlyRentUSD}
                  onChange={(e) => setFormData({ ...formData, monthlyRentUSD: Number(e.target.value) })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Area (sq ft)</label>
                <input
                  type="number"
                  value={formData.areaSqFt}
                  onChange={(e) => setFormData({ ...formData, areaSqFt: Number(e.target.value) })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs"
            >
              Save New Shop Unit
            </button>
          </form>
        </Modal>
      )}

    </div>
  );
};
