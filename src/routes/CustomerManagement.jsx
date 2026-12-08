import React, { useState } from 'react';
import { Search, Plus, ChevronDown, TrendingUp, DollarSign, Users, CreditCard } from 'lucide-react';

function CustomerManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterBy, setFilterBy] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);

  const allCustomers = [
    {
      id: 1,
      name: "The Thirsty Hops Pub",
      contact: "contact@thirstyhops.com",
      phone: "(555) 123-4567",
      total: 15430.50,
      pref: "Bank Transfer",
      balance: 850.00,
      orders: 47
    },
    {
      id: 2,
      name: "Sunset Tavern & Grill",
      contact: "orders@sunsettavern.com",
      phone: "(555) 234-5678",
      total: 22150.75,
      pref: "Credit Card",
      balance: 0,
      orders: 68
    },
    {
      id: 3,
      name: "Downtown Sports Bar",
      contact: "info@downtownsports.com",
      phone: "(555) 345-6789",
      total: 18920.00,
      pref: "Cash",
      balance: 1200.50,
      orders: 52
    },
    {
      id: 4,
      name: "Riverside Brewery",
      contact: "purchasing@riverside.com",
      phone: "(555) 456-7890",
      total: 31580.25,
      pref: "Bank Transfer",
      balance: 0,
      orders: 89
    },
    {
      id: 5,
      name: "The Local Tap House",
      contact: "admin@localtap.com",
      phone: "(555) 567-8901",
      total: 12750.00,
      pref: "Credit Card",
      balance: 425.00,
      orders: 38
    },
    {
      id: 6,
      name: "Craft & Draft",
      contact: "orders@craftdraft.com",
      phone: "(555) 678-9012",
      total: 9840.50,
      pref: "Cash",
      balance: 0,
      orders: 31
    },
    {
      id: 7,
      name: "Harbor View Restaurant",
      contact: "purchasing@harborview.com",
      phone: "(555) 789-0123",
      total: 26340.75,
      pref: "Bank Transfer",
      balance: 1850.00,
      orders: 72
    },
    {
      id: 8,
      name: "The Beer Garden",
      contact: "info@beergarden.com",
      phone: "(555) 890-1234",
      total: 8520.00,
      pref: "Credit Card",
      balance: 0,
      orders: 28
    }
  ];

  const filteredCustomers = allCustomers
    .filter(customer => {
      const matchesSearch = 
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.phone.includes(searchQuery);
      
      const matchesFilter = 
        filterBy === 'all' ? true :
        filterBy === 'outstanding' ? customer.balance > 0 :
        filterBy === 'paid' ? customer.balance === 0 : true;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'total-high') return b.total - a.total;
      if (sortBy === 'total-low') return a.total - b.total;
      if (sortBy === 'orders') return b.orders - a.orders;
      return 0;
    });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCustomers = filteredCustomers.slice(startIndex, startIndex + itemsPerPage);

  const totalRevenue = allCustomers.reduce((sum, c) => sum + c.total, 0);
  const totalOutstanding = allCustomers.reduce((sum, c) => sum + c.balance, 0);
  const totalOrders = allCustomers.reduce((sum, c) => sum + c.orders, 0);

  const getPaymentColor = (pref) => {
    if (pref === 'Bank Transfer') return 'bg-blue-100 text-blue-700';
    if (pref === 'Credit Card') return 'bg-purple-100 text-purple-700';
    return 'bg-green-100 text-green-700';
  };

  return (
    <div className="min-h-screen mt-17 bg-linear-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                Customer Management
              </h1>
              <p className="text-gray-600">
                View, search, and manage all your customers in one place.
              </p>
            </div>

            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold shadow-lg shadow-green-600/30 transition-all hover:scale-105"
            >
              <Plus size={20} />
              <span>Add Customer</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Customers</span>
                <Users className="text-blue-600" size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{allCustomers.length}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Revenue</span>
                <TrendingUp className="text-green-600" size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Outstanding Balance</span>
                <DollarSign className="text-red-600" size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900">${totalOutstanding.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Orders</span>
                <CreditCard className="text-purple-600" size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            
            {/* Search */}
            <div className="lg:col-span-6">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  placeholder="Search by name, email, or phone..."
                />
              </div>
            </div>

            {/* Sort By */}
            <div className="lg:col-span-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg appearance-none cursor-pointer focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-white"
                >
                  <option value="name">Sort by: Name</option>
                  <option value="total-high">Total: High to Low</option>
                  <option value="total-low">Total: Low to High</option>
                  <option value="orders">Most Orders</option>
                </select>
                <ChevronDown className="absolute right-3 top-3 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>

            {/* Filter By */}
            <div className="lg:col-span-3">
              <div className="relative">
                <select
                  value={filterBy}
                  onChange={(e) => {
                    setFilterBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg appearance-none cursor-pointer focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-white"
                >
                  <option value="all">All Customers</option>
                  <option value="outstanding">Outstanding Balance</option>
                  <option value="paid">Fully Paid</option>
                </select>
                <ChevronDown className="absolute right-3 top-3 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Customer Name
                  </th>
                  <th className="hidden md:table-cell px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Contact Info
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Total Purchases
                  </th>
                  <th className="hidden lg:table-cell px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Payment Pref.
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Balance
                  </th>
                  <th className="px-4 sm:px-6 py-4"></th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {paginatedCustomers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      No customers found matching your search.
                    </td>
                  </tr>
                ) : (
                  paginatedCustomers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 sm:px-6 py-4">
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{customer.name}</div>
                          <div className="text-xs text-gray-500 md:hidden">{customer.orders} orders</div>
                        </div>
                      </td>
                      <td className="hidden md:table-cell px-4 sm:px-6 py-4">
                        <div className="text-sm text-gray-900">{customer.contact}</div>
                        <div className="text-xs text-gray-500">{customer.phone}</div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="text-sm font-semibold text-gray-900">
                          ${customer.total.toLocaleString(undefined, {minimumFractionDigits: 2})}
                        </div>
                        <div className="text-xs text-gray-500">{customer.orders} orders</div>
                      </td>
                      {/* <td className="hidden lg:table-cell px-4 sm:px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getPaymentColor(customer.pref)}`}>
                          {customer.pref}
                        </span>
                      </td> */}
                      <td className="px-4 sm:px-6 py-4">
                        <span className={`text-sm font-bold ${customer.balance > 0 ? 'text-red-600' : 'text-green-600'}`}>
                          ${customer.balance.toLocaleString(undefined, {minimumFractionDigits: 2})}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-right">
                        <button className="text-green-600 hover:text-green-800 text-sm font-medium hover:underline transition">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredCustomers.length > 0 && (
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold">{startIndex + 1}</span> to{' '}
                <span className="font-semibold">{Math.min(startIndex + itemsPerPage, filteredCustomers.length)}</span> of{' '}
                <span className="font-semibold">{filteredCustomers.length}</span> results
              </p>

              <div className="flex gap-1">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border border-gray-300 rounded-l-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  ‹
                </button>
                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx + 1}
                    onClick={() => setCurrentPage(idx + 1)}
                    className={`px-4 py-2 border transition ${
                      currentPage === idx + 1
                        ? 'bg-green-600 text-white border-green-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 border border-gray-300 rounded-r-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Customer</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Customer Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
              {/* <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none">
                <option>Select Payment Preference</option>
                <option>Bank Transfer</option>
                <option>Credit Card</option>
                <option>Cash</option>
              </select> */}
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition">
                  Cancel
                </button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold shadow-lg shadow-green-600/30 transition">
                  Add Customer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerManagement;