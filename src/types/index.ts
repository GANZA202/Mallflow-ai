export type Language = 'en' | 'rw' | 'fr';

export type Theme = 'light' | 'dark';

export type Role = 'admin' | 'director' | 'tenant_manager' | 'security_lead';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  mallName: string;
}

export type ShopStatus = 'Active' | 'Pending Renewal' | 'Vacant' | 'Under Maintenance';
export type ShopCategory = 'Fashion & Apparel' | 'Electronics & Tech' | 'Dining & Cafes' | 'Beauty & Wellness' | 'Entertainment' | 'Jewelry & Luxury' | 'Supermarket';
export type FloorLevel = 'Ground Floor' | 'Level 1' | 'Level 2' | 'Level 3' | 'Food Court' | 'Luxury Wing';

export interface Shop {
  id: string;
  shopNumber: string; // e.g. "G-102"
  name: string;
  category: ShopCategory;
  floor: FloorLevel;
  areaSqFt: number;
  monthlyRentUSD: number;
  status: ShopStatus;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  leaseStartDate: string;
  leaseEndDate: string;
  monthlySalesUSD: number;
  footfallMonthly: number;
  image: string;
  rating: number;
  posIntegrated: boolean;
}

export interface Tenant {
  id: string;
  companyName: string;
  regId: string;
  contactPerson: string;
  email: string;
  phone: string;
  shopsCount: number;
  totalMonthlyRent: number;
  paymentStatus: 'Paid' | 'Due Soon' | 'Overdue';
  leaseExpiry: string;
  documentsCount: number;
  avatar: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: 'Operations' | 'Security' | 'Maintenance' | 'Customer Service' | 'Administration' | 'Marketing';
  email: string;
  phone: string;
  shift: 'Morning (06:00 - 14:00)' | 'Evening (14:00 - 22:00)' | 'Night (22:00 - 06:00)' | 'Flexible';
  salaryUSD: number;
  status: 'Active' | 'On Leave' | 'Off Duty';
  attendanceRate: number;
  avatar: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'Platinum VIP' | 'Gold VIP' | 'Silver' | 'Standard';
  loyaltyPoints: number;
  totalSpentUSD: number;
  visitsCount: number;
  lastVisit: string;
  favoriteCategory: string;
  avatar: string;
}

export interface InventoryItem {
  id: string;
  barcode: string;
  productName: string;
  category: string;
  shopName: string;
  warehouseZone: string;
  stockQty: number;
  reorderLevel: number;
  unitPriceUSD: number;
  supplier: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Transaction {
  id: string;
  invoiceNumber: string;
  shopName: string;
  tenantName: string;
  type: 'Rent Payment' | 'Maintenance Fee' | 'Utility Billing' | 'Event Space Lease' | 'Marketing Levy';
  amountUSD: number;
  date: string;
  paymentMethod: 'Credit Card' | 'Wire Transfer' | 'Mobile Money' | 'Direct Debit';
  status: 'Completed' | 'Pending' | 'Refunded' | 'Failed';
  receiptUrl?: string;
}

export interface MallEvent {
  id: string;
  title: string;
  type: 'Promotion' | 'Exhibition' | 'Live Performance' | 'Seasonal Sale' | 'Product Launch';
  location: 'Central Atrium' | 'Grand Plaza' | 'Rooftop Deck' | 'Food Court Stage' | 'Cinema Hall 1';
  startDate: string;
  endDate: string;
  organizer: string;
  expectedFootfall: number;
  budgetUSD: number;
  status: 'Upcoming' | 'Live Now' | 'Completed' | 'Draft';
  bannerImage: string;
  description: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'alert' | 'info' | 'success' | 'warning';
  read: boolean;
}

export interface MallTask {
  id: string;
  title: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  assignedTo: string;
  completed: boolean;
}
