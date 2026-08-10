import React, { useState, useEffect } from 'react';
import { 
  Boxes, Search, Scan, QrCode, AlertTriangle, CheckCircle2, 
  ArrowUpRight, RefreshCw, Volume2, VolumeX, ShieldAlert, Plus 
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { mockInventory } from '../../data/mockData';
import { InventoryItem } from '../../types';
import { Modal } from '../common/Modal';
import { SupabaseDataService } from '../../services/supabaseService';

export const InventoryView: React.FC = () => {
  const { t } = useI18n();
  const [items, setItems] = useState<InventoryItem[]>(mockInventory);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scannedCode, setScannedCode] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [productName, setProductName] = useState('');
  const [barcode, setBarcode] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [shopName, setShopName] = useState('iStore Apple Hub');
  const [warehouseZone, setWarehouseZone] = useState('Zone A-1 (Main Vault)');
  const [stockQty, setStockQty] = useState<number>(100);
  const [unitPriceUSD, setUnitPriceUSD] = useState<number>(250);
  const [supplier, setSupplier] = useState('Global Logistics Corp');

  useEffect(() => {
    SupabaseDataService.getInventory().then(res => setItems(res));
  }, []);

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const generatedBarcode = barcode || `${Math.floor(100000000000 + Math.random() * 900000000000)}`;

    const newItem = await SupabaseDataService.addInventory({
      productName,
      barcode: generatedBarcode,
      category,
      shopName,
      warehouseZone,
      stockQty,
      reorderLevel: 15,
      unitPriceUSD,
      supplier,
      status: stockQty > 20 ? 'In Stock' : stockQty > 0 ? 'Low Stock' : 'Out of Stock'
    });

    setItems(prev => [newItem, ...prev]);
    setIsAddModalOpen(false);
    setLoading(false);

    // Reset Form
    setProductName('');
    setBarcode('');
  };

  const filtered = items.filter(i => 
    i.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.barcode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.shopName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startScanSim = () => {
    setIsScanning(true);
    setScannedCode('');
    setTimeout(() => {
      const sampleCodes = ['880609123456', '194252001928', '733250100912', '334890123456'];
      const picked = sampleCodes[Math.floor(Math.random() * sampleCodes.length)];
      setScannedCode(picked);
      setSearchQuery(picked);
      setIsScanning(false);
    }, 1800);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {t('nav.inventory')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Shared central mall warehouse zones, kiosk stock transfers, and automated barcode verification.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Stock Item</span>
          </button>

          <button
            onClick={startScanSim}
            disabled={isScanning}
            className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg shadow-teal-500/20 flex items-center gap-2 transition-all"
          >
            <Scan className="w-4 h-4" />
            <span>{isScanning ? 'Scanning...' : 'Simulate Scanner'}</span>
          </button>
        </div>
      </div>

      {/* SCANNER OPTICAL SIMULATION OVERLAY */}
      {isScanning && (
        <div className="p-6 rounded-3xl bg-slate-950 border-2 border-teal-500/80 shadow-2xl text-center space-y-4 animate-pulse">
          <div className="relative w-48 h-20 mx-auto border-2 border-dashed border-teal-400 rounded-xl flex items-center justify-center overflow-hidden">
            <div className="absolute inset-x-0 h-0.5 bg-red-500 shadow-lg shadow-red-500 animate-bounce" />
            <QrCode className="w-10 h-10 text-teal-400 opacity-60" />
          </div>
          <p className="text-xs font-mono text-teal-400">ALIGNING OPTICAL SENSOR TO BARCODE SKU...</p>
        </div>
      )}

      {/* SEARCH STRIP */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search product name, barcode, shop..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
          />
        </div>

        {scannedCode && (
          <div className="text-xs font-mono text-teal-500 font-semibold flex items-center gap-2">
            <span>Scanned Code: {scannedCode}</span>
            <button onClick={() => { setSearchQuery(''); setScannedCode(''); }} className="text-slate-400 underline">Clear</button>
          </div>
        )}
      </div>

      {/* INVENTORY DATA TABLE */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase font-semibold">
              <tr>
                <th className="p-3.5">SKU Barcode</th>
                <th className="p-3.5">Product Name</th>
                <th className="p-3.5">Shop / Kiosk</th>
                <th className="p-3.5">Warehouse Zone</th>
                <th className="p-3.5">Stock Qty</th>
                <th className="p-3.5">Unit Price</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-3.5 font-mono font-bold text-teal-600 dark:text-teal-400">{item.barcode}</td>
                  <td className="p-3.5 font-semibold text-slate-900 dark:text-slate-100">{item.productName}</td>
                  <td className="p-3.5 text-slate-600 dark:text-slate-300">{item.shopName}</td>
                  <td className="p-3.5 text-slate-500">{item.warehouseZone}</td>
                  <td className="p-3.5 font-bold">{item.stockQty} units</td>
                  <td className="p-3.5 font-bold text-slate-900 dark:text-slate-100">${item.unitPriceUSD}</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      item.status === 'In Stock'
                        ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-500'
                        : item.status === 'Low Stock'
                        ? 'bg-amber-50 dark:bg-amber-950 text-amber-500'
                        : 'bg-rose-50 dark:bg-rose-950 text-rose-500'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button 
                      onClick={() => alert(`Reorder trigger sent to supplier: ${item.supplier}`)}
                      className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-semibold text-[11px]"
                    >
                      Reorder
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD INVENTORY STOCK MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New Inventory SKU Stock"
      >
        <form onSubmit={handleCreateItem} className="space-y-4 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Product Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sony WH-1000XM5 Headphones"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Barcode / SKU (Optional)
              </label>
              <input
                type="text"
                placeholder="Leave blank for auto-generator"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Electronics">Electronics</option>
                <option value="Fashion & Apparel">Fashion & Apparel</option>
                <option value="Jewelry & Watches">Jewelry & Watches</option>
                <option value="Beauty & Cosmetics">Beauty & Cosmetics</option>
                <option value="Food & Grocery">Food & Grocery</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Shop / Kiosk Outlet
              </label>
              <input
                type="text"
                required
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Warehouse Zone
              </label>
              <select
                value={warehouseZone}
                onChange={(e) => setWarehouseZone(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Zone A-1 (Main Vault)">Zone A-1 (Main Vault)</option>
                <option value="Zone B-3 (Cold Storage)">Zone B-3 (Cold Storage)</option>
                <option value="Zone C-2 (Kiosk Bay)">Zone C-2 (Kiosk Bay)</option>
                <option value="Zone D-4 (Overflow Bay)">Zone D-4 (Overflow Bay)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Stock Quantity
              </label>
              <input
                type="number"
                required
                value={stockQty}
                onChange={(e) => setStockQty(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Unit Price ($ USD)
              </label>
              <input
                type="number"
                required
                value={unitPriceUSD}
                onChange={(e) => setUnitPriceUSD(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Supplier / Distributor
            </label>
            <input
              type="text"
              required
              value={supplier}
              onChange={(e) => setSupplier(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
            />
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
              {loading ? 'Adding Item...' : 'Register Stock Item'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
