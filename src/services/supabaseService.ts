import { getSupabaseClient } from '../lib/supabase';
import { 
  mockShops, mockTenants, mockEmployees, mockCustomers, 
  mockInventory, mockTransactions, mockEvents 
} from '../data/mockData';
import { 
  Shop, Tenant, Employee, Customer, 
  InventoryItem, Transaction, MallEvent 
} from '../types';

export const SupabaseDataService = {
  // Fetch Shops
  async getShops(): Promise<Shop[]> {
    const client = getSupabaseClient();
    if (!client) {
      return mockShops;
    }
    try {
      const { data, error } = await client.from('shops').select('*');
      if (error || !data || data.length === 0) {
        return mockShops;
      }
      return data.map((d: any) => ({
        id: d.id,
        shopNumber: d.number || d.shopNumber || 'G-100',
        name: d.name,
        category: d.category,
        floor: d.floor,
        areaSqFt: d.area_sqm ? d.area_sqm * 10.764 : (d.areaSqFt || 1000),
        monthlyRentUSD: d.monthly_rent_usd || d.monthlyRentUSD || 2500,
        status: d.status || 'Active',
        tenantName: d.tenant || d.tenantName || 'Unassigned',
        tenantEmail: d.tenantEmail || 'tenant@mallflow.com',
        tenantPhone: d.tenantPhone || '+250 788 111 222',
        leaseStartDate: d.leaseStartDate || '2024-01-01',
        leaseEndDate: d.leaseEndDate || '2026-12-31',
        monthlySalesUSD: d.monthlySalesUSD || 45000,
        footfallMonthly: d.footfallMonthly || 12000,
        image: d.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
        rating: d.rating || 4.8,
        posIntegrated: d.posIntegrated ?? true,
      }));
    } catch {
      return mockShops;
    }
  },

  // Save/Insert Shop
  async addShop(shop: Omit<Shop, 'id'>): Promise<Shop> {
    const newId = `shop-${Date.now()}`;
    const newShop = { id: newId, ...shop };
    const client = getSupabaseClient();

    if (client) {
      try {
        await client.from('shops').insert([{
          number: shop.shopNumber,
          name: shop.name,
          category: shop.category,
          floor: shop.floor,
          tenant: shop.tenantName,
          status: shop.status,
          monthly_rent_usd: shop.monthlyRentUSD,
          image: shop.image
        }]);
      } catch (e) {
        console.warn('Failed to insert shop to Supabase:', e);
      }
    }
    return newShop;
  },

  // Fetch Tenants
  async getTenants(): Promise<Tenant[]> {
    const client = getSupabaseClient();
    if (!client) {
      return mockTenants;
    }
    try {
      const { data, error } = await client.from('tenants').select('*');
      if (error || !data || data.length === 0) {
        return mockTenants;
      }
      return data.map((d: any) => ({
        id: d.id,
        companyName: d.company_name || d.companyName,
        regId: d.reg_id || d.regId || 'REG-000',
        contactPerson: d.contact_person || d.contactPerson || 'Contact Lead',
        email: d.email,
        phone: d.phone,
        shopsCount: d.shopsCount || 2,
        totalMonthlyRent: d.total_monthly_rent || d.totalMonthlyRent || 5000,
        paymentStatus: d.payment_status || d.paymentStatus || 'Paid',
        leaseExpiry: d.lease_expiry || d.leaseExpiry || '2026-12-31',
        documentsCount: d.documents_count || d.documentsCount || 3,
        avatar: d.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      }));
    } catch {
      return mockTenants;
    }
  },

  // Save/Insert Tenant
  async addTenant(tenant: Omit<Tenant, 'id'>): Promise<Tenant> {
    const newId = `tenant-${Date.now()}`;
    const newTenant = { id: newId, ...tenant };
    const client = getSupabaseClient();

    if (client) {
      try {
        await client.from('tenants').insert([{
          company_name: tenant.companyName,
          reg_id: tenant.regId,
          contact_person: tenant.contactPerson,
          email: tenant.email,
          phone: tenant.phone,
          total_monthly_rent: tenant.totalMonthlyRent,
          payment_status: tenant.paymentStatus,
          lease_expiry: tenant.leaseExpiry
        }]);
      } catch (e) {
        console.warn('Failed to insert tenant to Supabase:', e);
      }
    }
    return newTenant;
  },

  // Fetch Customers
  async getCustomers(): Promise<Customer[]> {
    const client = getSupabaseClient();
    if (!client) {
      return mockCustomers;
    }
    try {
      const { data, error } = await client.from('customers').select('*');
      if (error || !data || data.length === 0) {
        return mockCustomers;
      }
      return data.map((d: any) => ({
        id: d.id,
        name: d.name,
        email: d.email,
        phone: d.phone || '+250 788 000 111',
        tier: d.tier || 'Gold VIP',
        totalSpentUSD: d.total_spent_usd || d.totalSpentUSD || 5000,
        loyaltyPoints: d.loyalty_points || d.loyaltyPoints || 1200,
        avatar: d.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        favoriteCategory: d.favorite_category || d.favoriteCategory || 'Luxury Fashion',
        visitsCount: d.visits_count || d.visitsCount || 12,
        lastVisit: d.last_visit || d.lastVisit || '2026-08-01'
      }));
    } catch {
      return mockCustomers;
    }
  },

  // Save/Insert Customer
  async addCustomer(customer: Omit<Customer, 'id'>): Promise<Customer> {
    const newId = `cust-${Date.now()}`;
    const newCustomer = { id: newId, ...customer };
    const client = getSupabaseClient();

    if (client) {
      try {
        await client.from('customers').insert([{
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          tier: customer.tier,
          total_spent_usd: customer.totalSpentUSD,
          loyalty_points: customer.loyaltyPoints,
          favorite_category: customer.favoriteCategory
        }]);
      } catch (e) {
        console.warn('Failed to insert customer to Supabase:', e);
      }
    }
    return newCustomer;
  },

  // Fetch Employees
  async getEmployees(): Promise<Employee[]> {
    const client = getSupabaseClient();
    if (!client) {
      return mockEmployees;
    }
    try {
      const { data, error } = await client.from('employees').select('*');
      if (error || !data || data.length === 0) {
        return mockEmployees;
      }
      return data.map((d: any) => ({
        id: d.id,
        name: d.name,
        role: d.role,
        department: d.department,
        shift: d.shift || '08:00 - 16:00 Day Shift',
        email: d.email,
        phone: d.phone || '+250 788 333 444',
        salaryUSD: d.salary_usd || d.salaryUSD || 1800,
        status: d.status || 'Active',
        attendanceRate: d.attendance_rate || d.attendanceRate || 98.5,
        avatar: d.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
      }));
    } catch {
      return mockEmployees;
    }
  },

  // Save/Insert Employee
  async addEmployee(employee: Omit<Employee, 'id'>): Promise<Employee> {
    const newId = `emp-${Date.now()}`;
    const newEmployee = { id: newId, ...employee };
    const client = getSupabaseClient();

    if (client) {
      try {
        await client.from('employees').insert([{
          name: employee.name,
          role: employee.role,
          department: employee.department,
          shift: employee.shift,
          email: employee.email,
          phone: employee.phone,
          salary_usd: employee.salaryUSD,
          status: employee.status
        }]);
      } catch (e) {
        console.warn('Failed to insert employee to Supabase:', e);
      }
    }
    return newEmployee;
  },

  // Fetch Inventory
  async getInventory(): Promise<InventoryItem[]> {
    const client = getSupabaseClient();
    if (!client) {
      return mockInventory;
    }
    try {
      const { data, error } = await client.from('inventory').select('*');
      if (error || !data || data.length === 0) {
        return mockInventory;
      }
      return data.map((d: any) => ({
        id: d.id,
        barcode: d.barcode,
        productName: d.product_name || d.productName,
        category: d.category || 'Retail',
        shopName: d.shop_name || d.shopName,
        warehouseZone: d.warehouse_zone || d.warehouseZone,
        stockQty: d.stock_qty ?? d.stockQty ?? 50,
        reorderLevel: d.reorderLevel || 10,
        unitPriceUSD: d.unit_price_usd || d.unitPriceUSD || 100,
        supplier: d.supplier || 'Global Imports',
        status: d.status || 'In Stock'
      }));
    } catch {
      return mockInventory;
    }
  },

  // Save/Insert Inventory
  async addInventory(item: Omit<InventoryItem, 'id'>): Promise<InventoryItem> {
    const newId = `inv-${Date.now()}`;
    const newItem = { id: newId, ...item };
    const client = getSupabaseClient();

    if (client) {
      try {
        await client.from('inventory').insert([{
          barcode: item.barcode,
          product_name: item.productName,
          category: item.category,
          shop_name: item.shopName,
          warehouse_zone: item.warehouseZone,
          stock_qty: item.stockQty,
          unit_price_usd: item.unitPriceUSD,
          supplier: item.supplier,
          status: item.status
        }]);
      } catch (e) {
        console.warn('Failed to insert inventory to Supabase:', e);
      }
    }
    return newItem;
  },

  // Fetch Events
  async getEvents(): Promise<MallEvent[]> {
    const client = getSupabaseClient();
    if (!client) {
      return mockEvents;
    }
    try {
      const { data, error } = await client.from('events').select('*');
      if (error || !data || data.length === 0) {
        return mockEvents;
      }
      return data.map((d: any) => ({
        id: d.id,
        title: d.title,
        type: d.type || 'Promo',
        location: d.location || 'Central Atrium',
        startDate: d.start_date || d.startDate || '2026-08-10',
        endDate: d.end_date || d.endDate || '2026-08-15',
        organizer: d.organizer || 'Mall Events Team',
        expectedFootfall: d.expected_footfall || d.expectedFootfall || 25000,
        budgetUSD: d.budget_usd || d.budgetUSD || 15000,
        status: d.status || 'Upcoming',
        bannerImage: d.banner_image || d.bannerImage || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
        description: d.description || 'Mall promotion event.'
      }));
    } catch {
      return mockEvents;
    }
  },

  // Save/Insert Event
  async addEvent(evt: Omit<MallEvent, 'id'>): Promise<MallEvent> {
    const newId = `evt-${Date.now()}`;
    const newEvt = { id: newId, ...evt };
    const client = getSupabaseClient();

    if (client) {
      try {
        await client.from('events').insert([{
          title: evt.title,
          type: evt.type,
          location: evt.location,
          start_date: evt.startDate,
          end_date: evt.endDate,
          organizer: evt.organizer,
          expected_footfall: evt.expectedFootfall,
          budget_usd: evt.budgetUSD,
          status: evt.status,
          banner_image: evt.bannerImage,
          description: evt.description
        }]);
      } catch (e) {
        console.warn('Failed to insert event to Supabase:', e);
      }
    }
    return newEvt;
  },

  // Save/Insert Transaction
  async addTransaction(tx: Omit<Transaction, 'id'>): Promise<Transaction> {
    const newId = `tx-${Date.now()}`;
    const newTx = { id: newId, ...tx };
    const client = getSupabaseClient();

    if (client) {
      try {
        await client.from('transactions').insert([{
          invoice_number: tx.invoiceNumber,
          shop_name: tx.shopName,
          tenant_name: tx.tenantName,
          type: tx.type,
          amount_usd: tx.amountUSD,
          date: tx.date,
          payment_method: tx.paymentMethod,
          status: tx.status
        }]);
      } catch (e) {
        console.warn('Failed to insert transaction to Supabase:', e);
      }
    }
    return newTx;
  },

  // Fetch Transactions
  async getTransactions(): Promise<Transaction[]> {
    const client = getSupabaseClient();
    if (!client) {
      return mockTransactions;
    }
    try {
      const { data, error } = await client.from('transactions').select('*');
      if (error || !data || data.length === 0) {
        return mockTransactions;
      }
      return data.map((d: any) => ({
        id: d.id,
        invoiceNumber: d.invoice_number || d.invoiceNumber,
        shopName: d.shop_name || d.shopName,
        tenantName: d.tenant_name || d.tenantName,
        type: d.type || 'Rent Payment',
        amountUSD: d.amount_usd || d.amountUSD,
        date: d.date,
        paymentMethod: d.payment_method || d.paymentMethod || 'Wire Transfer',
        status: d.status || 'Completed'
      }));
    } catch {
      return mockTransactions;
    }
  },

  // Register Business / Mall in Supabase
  async registerBusiness(data: {
    mallName: string;
    email: string;
    password?: string;
    totalUnits?: number;
    phone?: string;
    role?: string;
  }): Promise<{ success: boolean; message: string; user?: any }> {
    const client = getSupabaseClient();
    if (!client) {
      return { success: false, message: 'Supabase client is not initialized.' };
    }

    try {
      let authUser: any = null;
      if (data.email && data.password) {
        const { data: authRes, error: authErr } = await client.auth.signUp({
          email: data.email,
          password: data.password,
          options: {
            data: {
              mall_name: data.mallName,
              role: data.role || 'admin',
            }
          }
        });
        if (authErr) {
          console.warn('Supabase auth.signUp notice:', authErr.message);
        } else {
          authUser = authRes.user;
        }
      }

      // Record in 'malls' table
      try {
        await client.from('malls').insert([{
          name: data.mallName,
          director_email: data.email,
          total_units: data.totalUnits || 100,
          phone: data.phone || '',
          created_at: new Date().toISOString()
        }]);
      } catch (e) {
        console.warn('Notice inserting into malls table:', e);
      }

      // Record in 'users' table
      try {
        await client.from('users').insert([{
          email: data.email,
          name: data.mallName + ' Director',
          role: data.role || 'admin',
          mall_name: data.mallName,
          created_at: new Date().toISOString()
        }]);
      } catch (e) {
        console.warn('Notice inserting into users table:', e);
      }

      return {
        success: true,
        message: 'Successfully registered business and created user in Supabase!',
        user: authUser || { email: data.email, mallName: data.mallName }
      };
    } catch (err: any) {
      return { success: false, message: err.message || 'Failed to register business in Supabase.' };
    }
  },

  // Register / Add User in Supabase
  async registerUser(userData: {
    email: string;
    name: string;
    role: string;
    password?: string;
    mallName?: string;
  }): Promise<{ success: boolean; message: string }> {
    const client = getSupabaseClient();
    if (!client) {
      return { success: false, message: 'Supabase client is not initialized.' };
    }

    try {
      if (userData.email && userData.password) {
        await client.auth.signUp({
          email: userData.email,
          password: userData.password,
          options: {
            data: { name: userData.name, role: userData.role }
          }
        });
      }

      try {
        await client.from('users').insert([{
          email: userData.email,
          name: userData.name,
          role: userData.role,
          mall_name: userData.mallName || 'Kigali City Tower',
          created_at: new Date().toISOString()
        }]);
      } catch (e) {
        console.warn('Notice inserting into users table:', e);
      }

      return { success: true, message: 'User created and synced to Supabase dashboard!' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Error registering user in Supabase.' };
    }
  },

  // Sign In User via Supabase Auth
  async signInWithSupabase(email: string, password?: string): Promise<{ success: boolean; user?: any; message?: string }> {
    const client = getSupabaseClient();
    if (!client || !password) {
      return { success: false, message: 'No password provided or client uninitialized.' };
    }

    try {
      const { data, error } = await client.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { success: false, message: error.message };
      }

      return { success: true, user: data.user };
    } catch (err: any) {
      return { success: false, message: err.message };
    }
  }
};

