import React, { useState, useEffect } from 'react';
import { 
  UserCheck, Search, ShieldCheck, Clock, CheckCircle2, 
  Calendar, DollarSign, Plus, Mail, Phone, Briefcase, UserPlus 
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { mockEmployees } from '../../data/mockData';
import { Employee } from '../../types';
import { Modal } from '../common/Modal';
import { SupabaseDataService } from '../../services/supabaseService';

export const EmployeesView: React.FC = () => {
  const { t } = useI18n();
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [department, setDepartment] = useState('Security');
  const [shift, setShift] = useState('08:00 - 16:00 Day Shift');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+250 788 ');
  const [salaryUSD, setSalaryUSD] = useState<number>(1800);
  const [status, setStatus] = useState<Employee['status']>('Active');

  useEffect(() => {
    SupabaseDataService.getEmployees().then(res => setEmployees(res));
  }, []);

  const handleCreateEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newEmp = await SupabaseDataService.addEmployee({
      name,
      role,
      department,
      shift,
      email,
      phone,
      salaryUSD,
      status,
      attendanceRate: 98.8,
      avatar: `https://images.unsplash.com/photo-${1507003211169 + Math.floor(Math.random() * 500)}?auto=format&fit=crop&q=80&w=200`
    });

    setEmployees(prev => [newEmp, ...prev]);
    setIsAddModalOpen(false);
    setLoading(false);

    // Reset Form
    setName('');
    setRole('');
    setEmail('');
  };

  const filtered = employees.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = departmentFilter === 'All' || e.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  const totalPayroll = employees.reduce((sum, e) => sum + e.salaryUSD, 0);

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            {t('nav.employees')}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Staff directory, security shift rosters, attendance rate metrics, and monthly payroll summaries.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff Member</span>
        </button>
      </div>

      {/* PAYROLL & SHIFT METRIC STRIP */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] text-slate-400 font-semibold uppercase">Total Monthly Payroll</span>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">${totalPayroll.toLocaleString()}</div>
          <span className="text-xs text-slate-500">across 5 active departments</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] text-slate-400 font-semibold uppercase">Avg On-Time Attendance</span>
          <div className="text-2xl font-bold text-teal-500 mt-1">98.4%</div>
          <span className="text-xs text-emerald-500 font-medium">Clock-in verified via biometric gate</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] text-slate-400 font-semibold uppercase">Active Security Roster</span>
          <div className="text-2xl font-bold text-amber-500 mt-1">24/7 Patrol</div>
          <span className="text-xs text-slate-500">Day & Night shift coverage</span>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
          />
        </div>

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none"
        >
          <option value="All">All Departments</option>
          <option value="Security">Security</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Customer Service">Customer Service</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      {/* EMPLOYEE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((emp) => (
          <div
            key={emp.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={emp.avatar}
                  alt={emp.name}
                  className="w-12 h-12 rounded-2xl object-cover ring-2 ring-blue-500/20"
                />
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100">{emp.name}</h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{emp.role}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block">Department:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{emp.department}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Attendance Rate:</span>
                  <span className="font-bold text-emerald-500">{emp.attendanceRate}%</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{emp.shift}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{emp.email}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                ${emp.salaryUSD.toLocaleString()} / mo
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                emp.status === 'Active' ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-500' : 'bg-amber-50 dark:bg-amber-950 text-amber-500'
              }`}>
                {emp.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ADD STAFF MEMBER MODAL */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Mall Staff Member"
      >
        <form onSubmit={handleCreateEmployee} className="space-y-4 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Jean Paul Habimana"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Job Designation / Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Lead CCTV Officer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Security">Security</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Customer Service">Customer Service</option>
                <option value="Marketing">Marketing</option>
                <option value="Administration">Administration</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Shift Schedule
              </label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="08:00 - 16:00 Day Shift">08:00 - 16:00 Day Shift</option>
                <option value="16:00 - 00:00 Night Shift">16:00 - 00:00 Night Shift</option>
                <option value="00:00 - 08:00 Overnight">00:00 - 08:00 Overnight</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="staff@mallflow.rw"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Monthly Salary ($ USD)
              </label>
              <input
                type="number"
                required
                value={salaryUSD}
                onChange={(e) => setSalaryUSD(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Employment Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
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
              {loading ? 'Adding Staff...' : 'Add Staff Member'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
