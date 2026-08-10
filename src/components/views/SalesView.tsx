import React, { useState, useEffect } from 'react';
import { 
  Receipt, Search, Printer, Download, DollarSign, 
  CheckCircle2, Clock, RefreshCw, FileText, Plus 
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { mockTransactions } from '../../data/mockData';
import { Transaction } from '../../types';
import { Modal } from '../common/Modal';
import { SupabaseDataService } from '../../services/supabaseService';

export const SalesView: React.FC = () => {
  const { t } = useI18n();
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [shopName, setShopName] = useState('Simba Supermarket');
  const [tenantName, setTenantName] = useState('Simba Retail Group');
  const [type, setType] = useState<Transaction['type']>('Rent Payment');
  const [amountUSD, setAmountUSD] = useState<number>(4500);
  const [paymentMethod, setPaymentMethod] = useState<Transaction['paymentMethod']>('Wire Transfer');
  const [status, setStatus] = useState<Transaction['status']>('Completed');

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const generatedInvNumber = `INV-${2026000 + Math.floor(Math.random() * 9000)}`;
    const today = new Date().toISOString().split('T')[0];

    const newTx = await SupabaseDataService.addTransaction({
      invoiceNumber: generatedInvNumber,
      shopName,
      tenantName,
      type,
      amountUSD,
      date: today,
      status,
      paymentMethod
    });

    setTransactions(prev => [newTx, ...prev]);
    setIsAddModalOpen(false);
    setLoading(false);

    // Reset Form
    setAmountUSD(4500);
  };

  const filtered = transactions.filter(t => 
    t.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.tenantName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCollected = transactions
    .filter(t => t.status === 'Completed')
    .reduce((sum, t) => sum + t.amountUSD, 0);

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {t('nav.sales')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Rent collection, maintenance levies, percentage turnover sharing, and official PDF receipts.
          </p>
        </div>

        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Generate New Invoice</span>
        </button>
      </div>

      {/* METRIC CARD */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white shadow-xl flex items-center justify-between">
        <div>
          <span className="text-xs uppercase font-semibold text-blue-200">Total Cleared Collection</span>
          <div className="text-3xl font-extrabold mt-1">${totalCollected.toLocaleString()} USD</div>
          <span className="text-xs text-teal-300">Reconciled via wire transfer & card processor</span>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
          <Receipt className="w-6 h-6 text-teal-300" />
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search invoice #, shop name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
          />
        </div>
      </div>

      {/* TRANSACTIONS TABLE */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="p-3.5">Invoice #</th>
                <th className="p-3.5">Shop / Tenant</th>
                <th className="p-3.5">Category Type</th>
                <th className="p-3.5">Billing Date</th>
                <th className="p-3.5">Payment Method</th>
                <th className="p-3.5">Amount</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-3.5 font-mono font-bold text-blue-600 dark:text-blue-400">{tx.invoiceNumber}</td>
                  <td className="p-3.5">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">{tx.shopName}</div>
                    <div className="text-[10px] text-slate-400">{tx.tenantName}</div>
                  </td>
                  <td className="p-3.5 text-slate-500">{tx.type}</td>
                  <td className="p-3.5 text-slate-500">{tx.date}</td>
                  <td className="p-3.5 text-slate-600 dark:text-slate-300">{tx.paymentMethod}</td>
                  <td className="p-3.5 font-extrabold text-slate-900 dark:text-slate-100">${tx.amountUSD.toLocaleString()}</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      tx.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-500' :
                      tx.status === 'Pending' ? 'bg-amber-50 dark:bg-amber-950 text-amber-500' : 'bg-rose-50 dark:bg-rose-950 text-rose-500'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => setSelectedTx(tx)}
                      className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold text-[11px]"
                    >
                      Inspect Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PRINTABLE INVOICE MODAL */}
      {selectedTx && (
        <Modal
          isOpen={!!selectedTx}
          onClose={() => setSelectedTx(null)}
          title={`Official Invoice - ${selectedTx.invoiceNumber}`}
          subtitle={`Issued by MallFlow Management • ${selectedTx.date}`}
        >
          <div className="space-y-6 text-left p-2">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-blue-600">MallFlow Real Estate Corp</h3>
                  <p className="text-xs text-slate-400">Kigali City Tower & Promenade</p>
                </div>
                <span className="font-mono text-xs font-bold text-slate-500">{selectedTx.invoiceNumber}</span>
              </div>

              <div className="border-t border-b border-slate-200 dark:border-slate-700 py-3 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Billed To:</span>
                  <div className="font-bold text-slate-900 dark:text-slate-100">{selectedTx.tenantName}</div>
                  <div className="text-slate-500">{selectedTx.shopName}</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Payment Details:</span>
                  <div className="font-bold text-slate-900 dark:text-slate-100">{selectedTx.paymentMethod}</div>
                  <div className="text-emerald-500 font-semibold">{selectedTx.status}</div>
                </div>
              </div>

              <div className="flex justify-between items-center text-sm font-bold pt-2">
                <span>Total Amount Due:</span>
                <span className="text-xl font-extrabold text-blue-600">${selectedTx.amountUSD.toLocaleString()} USD</span>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => alert('Printing Invoice PDF...')}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>Print PDF Invoice</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* GENERATE NEW INVOICE MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Generate New Financial Invoice"
        subtitle="Issue rent billing or maintenance levy"
      >
        <form onSubmit={handleCreateInvoice} className="space-y-4 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Shop / Commercial Unit
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Simba Supermarket"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Corporate Tenant Entity
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Simba Retail Group"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Billing Category
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Rent Payment">Rent Payment</option>
                <option value="Maintenance Fee">Maintenance Fee</option>
                <option value="Utility Billing">Utility Billing</option>
                <option value="Event Space Lease">Event Space Lease</option>
                <option value="Marketing Levy">Marketing Levy</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Amount ($ USD)
              </label>
              <input
                type="number"
                required
                value={amountUSD}
                onChange={(e) => setAmountUSD(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Payment Channel
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Wire Transfer">Wire Transfer</option>
                <option value="POS Card">POS Card</option>
                <option value="Mobile Money">Mobile Money</option>
                <option value="Corporate Cheque">Corporate Cheque</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Initial Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
              </select>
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
              {loading ? 'Generating...' : 'Issue Invoice'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
