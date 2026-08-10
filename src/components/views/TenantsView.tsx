import React, { useState, useEffect } from 'react';
import { 
  Users, Search, ShieldCheck, FileText, CheckCircle2, Clock, 
  AlertCircle, Download, Mail, Phone, DollarSign, Calendar, ExternalLink, Plus 
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { mockTenants } from '../../data/mockData';
import { Tenant } from '../../types';
import { Modal } from '../common/Modal';
import { SupabaseDataService } from '../../services/supabaseService';

export const TenantsView: React.FC = () => {
  const { t } = useI18n();
  const [tenants, setTenants] = useState<Tenant[]>(mockTenants);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // New Tenant Form State
  const [companyName, setCompanyName] = useState('');
  const [regId, setRegId] = useState('REG-');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+250 788 ');
  const [totalMonthlyRent, setTotalMonthlyRent] = useState<number>(4500);
  const [paymentStatus, setPaymentStatus] = useState<Tenant['paymentStatus']>('Paid');
  const [leaseExpiry, setLeaseExpiry] = useState('2027-12-31');

  useEffect(() => {
    SupabaseDataService.getTenants().then(res => setTenants(res));
  }, []);

  const handleCreateTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newTenant = await SupabaseDataService.addTenant({
      companyName,
      regId,
      contactPerson,
      email,
      phone,
      totalMonthlyRent,
      paymentStatus,
      leaseExpiry,
      shopsCount: 1,
      documentsCount: 3,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 500)}?auto=format&fit=crop&q=80&w=200`
    });

    setTenants(prev => [newTenant, ...prev]);
    setIsAddModalOpen(false);
    setLoading(false);

    // Reset Form
    setCompanyName('');
    setContactPerson('');
    setEmail('');
  };

  const filteredTenants = tenants.filter(t => 
    t.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.regId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {t('nav.tenants')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage corporate lease agreements, legal documents, and monthly rent collection statuses.
          </p>
        </div>

        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Onboard New Tenant</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search tenant by company, contact, registration ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
      </div>

      {/* TENANT CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTenants.map((tenant) => (
          <div
            key={tenant.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div>
              {/* Tenant Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={tenant.avatar}
                    alt={tenant.contactPerson}
                    className="w-11 h-11 rounded-2xl object-cover ring-2 ring-blue-500/20"
                  />
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">
                      {tenant.companyName}
                    </h3>
                    <span className="text-[10px] font-mono text-slate-400">{tenant.regId}</span>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                  tenant.paymentStatus === 'Paid'
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200'
                    : tenant.paymentStatus === 'Due Soon'
                    ? 'bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 border-amber-200'
                    : 'bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border-rose-200'
                }`}>
                  {tenant.paymentStatus}
                </span>
              </div>

              {/* Info Pills */}
              <div className="grid grid-cols-2 gap-2 mt-4 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block">Monthly Rent:</span>
                  <span className="font-bold text-teal-500">${tenant.totalMonthlyRent.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Lease Expiry:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{tenant.leaseExpiry}</span>
                </div>
              </div>

              {/* Contact Row */}
              <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{tenant.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{tenant.phone}</span>
                </div>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-slate-400">
                {tenant.documentsCount} Legal Docs Vault
              </span>
              <button
                onClick={() => setSelectedTenant(tenant)}
                className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-semibold text-xs hover:bg-blue-100 transition-colors"
              >
                Inspect Lease
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* LEASE INSPECT MODAL */}
      {selectedTenant && (
        <Modal
          isOpen={!!selectedTenant}
          onClose={() => setSelectedTenant(null)}
          title={`Lease Contract - ${selectedTenant.companyName}`}
          subtitle={`Registration ID: ${selectedTenant.regId}`}
        >
          <div className="space-y-6 text-left">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-3">
              <h4 className="font-bold text-xs uppercase text-slate-400">Contact & Representative</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div><strong>Primary Lead:</strong> {selectedTenant.contactPerson}</div>
                <div><strong>Email:</strong> {selectedTenant.email}</div>
                <div><strong>Phone:</strong> {selectedTenant.phone}</div>
                <div><strong>Monthly Rent:</strong> ${selectedTenant.totalMonthlyRent.toLocaleString()}</div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase text-slate-400">Legal Documents Vault</h4>
              <div className="space-y-2">
                {['Master_Lease_Agreement_2026.pdf', 'Fire_Safety_Certificate.pdf', 'Corporate_Tax_Registration.pdf'].map((doc, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-500" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{doc}</span>
                    </div>
                    <button className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-[11px] flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      <span>PDF</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedTenant(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ONBOARD NEW TENANT MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Onboard New Commercial Tenant"
        subtitle="Create corporate lease agreement profile"
      >
        <form onSubmit={handleCreateTenant} className="space-y-4 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Company / Brand Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Simba Supermarket Ltd"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Business Registration ID
              </label>
              <input
                type="text"
                required
                placeholder="e.g. REG-8849"
                value={regId}
                onChange={(e) => setRegId(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Primary Contact Representative
            </label>
            <input
              type="text"
              required
              placeholder="e.g. David Nkurunziza"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Corporate Email
              </label>
              <input
                type="email"
                required
                placeholder="tenant@simba.rw"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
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
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Monthly Rent ($ USD)
              </label>
              <input
                type="number"
                required
                value={totalMonthlyRent}
                onChange={(e) => setTotalMonthlyRent(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Initial Rent Status
              </label>
              <select
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Paid">Paid</option>
                <option value="Due Soon">Due Soon</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Lease End Date
              </label>
              <input
                type="date"
                value={leaseExpiry}
                onChange={(e) => setLeaseExpiry(e.target.value)}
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
              {loading ? 'Onboarding...' : 'Onboard Tenant'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
