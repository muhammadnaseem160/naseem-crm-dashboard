// Demo data — replace with Laravel / Node.js REST API calls.
export const stats = [
  { label: 'Total Sales', value: 'Rs 1,284,500', change: '+12.5%' },
  { label: 'Orders', value: '3,842', change: '+8.1%' },
  { label: 'Customers', value: '1,290', change: '+5.4%' },
  { label: 'Pending', value: '47', change: '-2.0%' },
]
export const salesByMonth = [
  { month: 'Jul', sales: 62 }, { month: 'Aug', sales: 78 },
  { month: 'Sep', sales: 71 }, { month: 'Oct', sales: 95 },
  { month: 'Nov', sales: 88 }, { month: 'Dec', sales: 120 },
]
export const customers = [
  { id: 1, name: 'Ahmed Raza', city: 'Islamabad', orders: 24, spent: 184000, status: 'Active' },
  { id: 2, name: 'Fatima Noor', city: 'Rawalpindi', orders: 18, spent: 142500, status: 'Active' },
  { id: 3, name: 'Bilal Hussain', city: 'Lahore', orders: 11, spent: 96000, status: 'Pending' },
  { id: 4, name: 'Ayesha Khan', city: 'Karachi', orders: 31, spent: 265000, status: 'Active' },
  { id: 5, name: 'Usman Tariq', city: 'Skardu', orders: 7, spent: 54000, status: 'Inactive' },
  { id: 6, name: 'Hira Shahid', city: 'Islamabad', orders: 15, spent: 118750, status: 'Active' },
]
export const orders = [
  { id: '#1042', customer: 'Ayesha Khan', total: 24500, payment: 'Paid' },
  { id: '#1041', customer: 'Ahmed Raza', total: 18900, payment: 'Paid' },
  { id: '#1040', customer: 'Bilal Hussain', total: 9200, payment: 'Pending' },
  { id: '#1039', customer: 'Fatima Noor', total: 31750, payment: 'Paid' },
]
