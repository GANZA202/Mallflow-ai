import React, { useState, useEffect } from 'react';
import { Database, CheckCircle2, AlertCircle, Copy, Check, ExternalLink, RefreshCw, Key, Server, Save, Trash2 } from 'lucide-react';
import { Modal } from './Modal';
import { isSupabaseConfigured, testSupabaseConnection, getSupabaseCredentials, saveSupabaseCredentials, clearSupabaseCredentials } from '../../lib/supabase';

interface SupabaseConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUPABASE_SQL_SCHEMA = `-- MallFlow Database Schema for Supabase
-- Run this script in your Supabase SQL Editor to initialize all tables!

-- 1. Shops Table
CREATE TABLE IF NOT EXISTS public.shops (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  number VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  floor VARCHAR(50) NOT NULL,
  tenant VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Active',
  area_sqm NUMERIC DEFAULT 100,
  monthly_rent_usd NUMERIC DEFAULT 2500,
  image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tenants Table
CREATE TABLE IF NOT EXISTS public.tenants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  reg_id VARCHAR(100) NOT NULL,
  contact_person VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  assigned_shops JSONB DEFAULT '[]'::jsonb,
  total_monthly_rent NUMERIC DEFAULT 0,
  lease_expiry DATE,
  payment_status VARCHAR(50) DEFAULT 'Paid',
  documents_count INT DEFAULT 3,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Employees Table
CREATE TABLE IF NOT EXISTS public.employees (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  shift VARCHAR(50) NOT NULL,
  attendance_rate NUMERIC DEFAULT 98.0,
  salary_usd NUMERIC DEFAULT 1200,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'Active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Customers Table
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  tier VARCHAR(50) DEFAULT 'Gold VIP',
  total_spent_usd NUMERIC DEFAULT 0,
  loyalty_points INT DEFAULT 0,
  visits_count INT DEFAULT 1,
  last_visit DATE,
  favorite_category VARCHAR(100),
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Inventory Table
CREATE TABLE IF NOT EXISTS public.inventory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  barcode VARCHAR(100) NOT NULL UNIQUE,
  product_name VARCHAR(255) NOT NULL,
  shop_name VARCHAR(255) NOT NULL,
  warehouse_zone VARCHAR(100) NOT NULL,
  stock_qty INT DEFAULT 0,
  unit_price_usd NUMERIC DEFAULT 0,
  status VARCHAR(50) DEFAULT 'In Stock',
  supplier VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Transactions Table
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  invoice_number VARCHAR(100) NOT NULL UNIQUE,
  shop_name VARCHAR(255) NOT NULL,
  tenant_name VARCHAR(255) NOT NULL,
  type VARCHAR(100) NOT NULL,
  amount_usd NUMERIC NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  status VARCHAR(50) DEFAULT 'Completed',
  payment_method VARCHAR(100) DEFAULT 'Wire Transfer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) policies for read/write
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" ON public.shops FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.tenants FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.employees FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.customers FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.inventory FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON public.transactions FOR SELECT USING (true);
`;

export const SupabaseConfigModal: React.FC<SupabaseConfigModalProps> = ({ isOpen, onClose }) => {
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);
  const [activeTab, setActiveTab] = useState<'status' | 'sql' | 'env'>('status');

  const credentials = getSupabaseCredentials();
  const [inputUrl, setInputUrl] = useState(credentials.url);
  const [inputKey, setInputKey] = useState(credentials.anonKey);
  const [configured, setConfigured] = useState(isSupabaseConfigured());

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    const result = await testSupabaseConnection();
    setTestResult(result);
    setTesting(false);
  };

  useEffect(() => {
    if (isOpen) {
      const creds = getSupabaseCredentials();
      setInputUrl(creds.url);
      setInputKey(creds.anonKey);
      setConfigured(isSupabaseConfigured());
      handleTestConnection();
    }
  }, [isOpen]);

  const handleSaveCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim() || !inputKey.trim()) {
      setTestResult({ success: false, message: 'Please enter both Supabase URL and Anon Key.' });
      return;
    }

    saveSupabaseCredentials(inputUrl, inputKey);
    setConfigured(isSupabaseConfigured());
    setTesting(true);
    const result = await testSupabaseConnection();
    setTestResult(result);
    setTesting(false);
  };

  const handleClearCredentials = () => {
    clearSupabaseCredentials();
    setInputUrl('');
    setInputKey('');
    setConfigured(false);
    setTestResult({ success: false, message: 'Credentials cleared. Supabase is disconnected.' });
  };

  const copySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Supabase Backend Connection"
      subtitle="Connect MallFlow to your live Supabase database & auth backend"
    >
      <div className="space-y-6 text-left">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('status')}
            className={`py-2 px-4 border-b-2 transition-colors ${
              activeTab === 'status'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Connection & Live Test
          </button>
          <button
            onClick={() => setActiveTab('env')}
            className={`py-2 px-4 border-b-2 transition-colors ${
              activeTab === 'env'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Setup Credentials
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            className={`py-2 px-4 border-b-2 transition-colors ${
              activeTab === 'sql'
                ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            SQL Database Schema
          </button>
        </div>

        {/* TAB 1: STATUS & QUICK CONFIG */}
        {activeTab === 'status' && (
          <div className="space-y-4">
            <div
              className={`p-4 rounded-2xl border flex items-start gap-3 ${
                configured
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  : 'bg-amber-50/50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
              }`}
            >
              {configured ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {configured ? 'Supabase Connected' : 'Supabase Not Configured'}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {configured
                    ? 'Your MallFlow application is connected to Supabase. Real-time data and API calls are enabled.'
                    : 'Paste your Supabase URL and Anon Key below to link your backend database immediately.'}
                </p>
              </div>
            </div>

            {/* Quick Config Form */}
            <form onSubmit={handleSaveCredentials} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
              <h5 className="font-bold text-xs uppercase text-slate-500 flex items-center gap-1.5">
                <Key className="w-4 h-4 text-emerald-500" />
                <span>Enter Credentials</span>
              </h5>

              <div className="space-y-2 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                    Supabase Project URL
                  </label>
                  <input
                    type="text"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    placeholder="https://your-project-id.supabase.co"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
                    Supabase Anon Key
                  </label>
                  <input
                    type="password"
                    value={inputKey}
                    onChange={(e) => setInputKey(e.target.value)}
                    placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-mono text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/20"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save & Connect</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleTestConnection}
                    disabled={testing}
                    className="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${testing ? 'animate-spin' : ''}`} />
                    <span>{testing ? 'Testing...' : 'Test Ping'}</span>
                  </button>
                </div>

                {configured && (
                  <button
                    type="button"
                    onClick={handleClearCredentials}
                    className="px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 font-semibold text-xs flex items-center gap-1 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </form>

            {/* Test Connection Result */}
            {testResult && (
              <div
                className={`p-3.5 rounded-2xl text-xs font-mono border ${
                  testResult.success
                    ? 'bg-emerald-100/70 dark:bg-emerald-950/70 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-100/70 dark:bg-rose-950/70 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold mb-1">
                  <Server className="w-4 h-4" />
                  <span>Diagnostic Status:</span>
                </div>
                {testResult.message}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ENV SETUP INSTRUCTIONS */}
        {activeTab === 'env' && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              You can also define these environment variables permanently in your AI Studio project secrets or build configuration:
            </p>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] font-mono uppercase text-slate-400 font-bold mb-1">
                  1. VITE_SUPABASE_URL
                </div>
                <div className="font-mono text-xs text-slate-800 dark:text-slate-200 break-all">
                  {inputUrl || 'https://<your-project-ref>.supabase.co'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] font-mono uppercase text-slate-400 font-bold mb-1">
                  2. VITE_SUPABASE_ANON_KEY
                </div>
                <div className="font-mono text-xs text-slate-800 dark:text-slate-200 break-all">
                  {inputKey
                    ? `${inputKey.slice(0, 20)}...${inputKey.slice(-10)}`
                    : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2">
              <Key className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Find your URL and anon key in your Supabase Dashboard under <strong>Project Settings → API</strong>.
              </span>
            </div>
          </div>
        )}

        {/* TAB 3: SQL SCHEMA */}
        {activeTab === 'sql' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Supabase Tables Initialization DDL
              </span>
              <button
                onClick={copySql}
                className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1 transition-all"
              >
                {copiedSql ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSql ? 'Copied!' : 'Copy SQL'}</span>
              </button>
            </div>

            <pre className="p-3 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[11px] max-h-64 overflow-y-auto border border-slate-800 whitespace-pre-wrap">
              {SUPABASE_SQL_SCHEMA}
            </pre>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-800">
          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-1"
          >
            <span>Open Supabase Dashboard</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

