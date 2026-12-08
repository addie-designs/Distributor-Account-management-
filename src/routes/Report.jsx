import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Download, Calendar } from 'lucide-react';

function Report() {
  const [timeframe, setTimeframe] = useState('30');
  const [salesView, setSalesView] = useState('weekly');

  const weeklyData = [
    { name: 'Week 1', revenue: 18500 },
    { name: 'Week 2', revenue: 22300 },
    { name: 'Week 3', revenue: 19800 },
    { name: 'Week 4', revenue: 26100 },
    { name: 'Week 5', revenue: 21200 },
    { name: 'Week 6', revenue: 17530 }
  ];

  const dailyData = [
    { name: 'Mon', revenue: 3200 },
    { name: 'Tue', revenue: 4100 },
    { name: 'Wed', revenue: 3800 },
    { name: 'Thu', revenue: 4500 },
    { name: 'Fri', revenue: 5200 },
    { name: 'Sat', revenue: 6100 },
    { name: 'Sun', revenue: 4630 }
  ];

  const monthlyData = [
    { name: 'Jul', revenue: 95000 },
    { name: 'Aug', revenue: 108000 },
    { name: 'Sep', revenue: 102000 },
    { name: 'Oct', revenue: 125430 }
  ];

  const paymentData = [
    { name: 'Credit Card', value: 60, amount: 75258 },
    { name: 'Bank Transfer', value: 25, amount: 31358 },
    { name: 'Cash', value: 15, amount: 18815 }
  ];

  const topProducts = [
    { name: 'Golden Lager', sku: 'BREW-001', qty: 1250, revenue: 15625 },
    { name: 'Amber Ale', sku: 'BREW-004', qty: 980, revenue: 12250 },
    { name: 'Stout Porter', sku: 'BREW-012', qty: 720, revenue: 9720 },
    { name: 'Crisp Cider', sku: 'CIDER-002', qty: 650, revenue: 8125 }
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899'];

  const getChartData = () => {
    switch(salesView) {
      case 'daily': return dailyData;
      case 'monthly': return monthlyData;
      default: return weeklyData;
    }
  };

  return (
    <div className="p-4 mt-17">
  
  {/* Header */}
  <div className="mb-6 sm:mb-8">
    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
      Reports & Analytics Dashboard
    </h2>
    <p className="text-gray-600 text-sm sm:text-base">
      View key sales metrics, performance charts, and top products.
    </p>
  </div>

  {/* Controls */}
  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
    
    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 cursor-pointer w-full sm:w-auto">
      <select 
        value={timeframe}
        onChange={(e) => setTimeframe(e.target.value)}
        className="border-none outline-none bg-transparent cursor-pointer w-full"
      >
        <option value="7">Last 7 Days</option>
        <option value="30">Last 30 Days</option>
        <option value="90">Last 90 Days</option>
      </select>
    </div>

    <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-full sm:w-auto">
      <Download size={20} />
      <span className="text-sm sm:text-base">Download Report</span>
    </button>

  </div>

  {/* Metrics Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">

    {/* Each card stays identical */}
    {/* Revenue */}
     <div className="bg-white p-6 rounded-xl border border-gray-200">
        <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
        <h3 className="text-3xl font-bold text-gray-900 mb-2">$125,430</h3>
        <div className="flex items-center gap-1 text-green-600 text-sm">
          <TrendingUp size={16} />
          <span>+2.5%</span>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <p className="text-sm text-gray-600 mb-1">Total Orders</p>
        <h3 className="text-3xl font-bold text-gray-900 mb-2">8,921</h3>
        <div className="flex items-center gap-1 text-green-600 text-sm">
          <TrendingUp size={16} />
          <span>+1.8%</span>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <p className="text-sm text-gray-600 mb-1">Average Order Value</p>
        <h3 className="text-3xl font-bold text-gray-900 mb-2">$14.06</h3>
        <div className="flex items-center gap-1 text-red-600 text-sm">
          <TrendingDown size={16} />
          <span>-0.5%</span>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <p className="text-sm text-gray-600 mb-1">New Customers</p>
        <h3 className="text-3xl font-bold text-gray-900 mb-2">312</h3>
        <div className="flex items-center gap-1 text-green-600 text-sm">
          <TrendingUp size={16} />
          <span>+5.2%</span>
        </div>
      </div>

    {/* ...other 3 cards unchanged */}

  </div>

  {/* Charts Section */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

    {/* Sales Chart: full width on mobile, spans 2 columns on desktop */}
    <div className="lg:col-span-2 bg-white p-4 sm:p-6 rounded-xl border border-gray-200">
      
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 gap-3">
        
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Sales Performance</h3>
          <p className="text-sm text-gray-600">Revenue trend for the selected period.</p>
        </div>

        <div className="flex gap-2">
          {['daily','weekly','monthly'].map(type => (
            <button 
              key={type}
              onClick={() => setSalesView(type)}
              className={`px-3 py-1 rounded text-sm ${
                salesView === type ? "bg-blue-100 text-blue-600" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={getChartData()}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            formatter={(value) => `$${value.toLocaleString()}`}
          />
          <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>

    {/* Payment Distribution */}
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-1">Payment Mode Distribution</h3>
      <p className="text-sm text-gray-600 mb-4">$125k</p>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={paymentData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
            {COLORS.map((c, idx) => <Cell key={idx} fill={c} />)}
          </Pie>
          <Tooltip formatter={(value) => `${value}%`} />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-4 space-y-2">
        {paymentData.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></span>
              <span className="text-sm text-gray-700">{item.name}</span>
            </div>
            <span className="text-sm font-medium text-gray-900">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>

  </div>

  {/* Top Products Table */}
  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
    <div className="p-4 sm:p-6 border-b border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900">Top-Selling Products</h3>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product Name</th>
            <th className="px-4 sm:px-6 py-3">SKU</th>
            <th className="px-4 sm:px-6 py-3">Quantity</th>
            <th className="px-4 sm:px-6 py-3">Revenue</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {topProducts.map((p, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              <td className="px-4 sm:px-6 py-3">{p.name}</td>
              <td className="px-4 sm:px-6 py-3">{p.sku}</td>
              <td className="px-4 sm:px-6 py-3">{p.qty.toLocaleString()}</td>
              <td className="px-4 sm:px-6 py-3 font-medium">${p.revenue.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>

</div>

    // <div className="min-h-screen bg-gray-50">
    //   {/* Sidebar */}
    //   {/* <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 p-6">
    //     <div className="mb-8">
    //       <h1 className="text-2xl font-bold text-gray-900">BrewCo</h1>
    //       <p className="text-sm text-gray-500">Distributors</p>
    //     </div>
        
    //     <nav className="space-y-2">
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
    //         <span className="text-xl">📊</span>
    //         <span>Dashboard</span>
    //       </a>
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
    //         <span className="text-xl">🛒</span>
    //         <span>Orders</span>
    //       </a>
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
    //         <span className="text-xl">📦</span>
    //         <span>Products</span>
    //       </a>
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
    //         <span className="text-xl">👥</span>
    //         <span>Customers</span>
    //       </a>
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium">
    //         <span className="text-xl">📈</span>
    //         <span>Reports</span>
    //       </a>
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
    //         <span className="text-xl">➕</span>
    //         <span>New Order</span>
    //       </a>
    //     </nav>

    //     <div className="absolute bottom-6 left-6 right-6 space-y-2">
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
    //         <span className="text-xl">⚙️</span>
    //         <span>Settings</span>
    //       </a>
    //       <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
    //         <span className="text-xl">❓</span>
    //         <span>Support</span>
    //       </a>
    //     </div>
    //   </div> */}

    //   {/* Main Content */}
    //   <div className=" p-8">
    //     {/* Header */}
    //     <div className="mb-8">
    //       <h2 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics Dashboard</h2>
    //       <p className="text-gray-600">View key sales metrics, performance charts, and top products.</p>
    //     </div>

    //     {/* Controls */}
    //     <div className="flex gap-4 mb-8">
    //       <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 cursor-pointer">
    //         <Calendar size={20} className="text-gray-600" />
    //         <select 
    //           value={timeframe}
    //           onChange={(e) => setTimeframe(e.target.value)}
    //           className="border-none outline-none bg-transparent cursor-pointer"
    //         >
    //           <option value="7">Last 7 Days</option>
    //           <option value="30">Last 30 Days</option>
    //           <option value="90">Last 90 Days</option>
    //         </select>
    //       </div>
          
    //       <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
    //         <Download size={20} />
    //         <span>Download Report</span>
    //       </button>
    //     </div>

    //     {/* Metrics Grid */}
    //     <div className="grid grid-cols-4 gap-6 mb-8">
    //       <div className="bg-white p-6 rounded-xl border border-gray-200">
    //         <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
    //         <h3 className="text-3xl font-bold text-gray-900 mb-2">$125,430</h3>
    //         <div className="flex items-center gap-1 text-green-600 text-sm">
    //           <TrendingUp size={16} />
    //           <span>+2.5%</span>
    //         </div>
    //       </div>

    //       <div className="bg-white p-6 rounded-xl border border-gray-200">
    //         <p className="text-sm text-gray-600 mb-1">Total Orders</p>
    //         <h3 className="text-3xl font-bold text-gray-900 mb-2">8,921</h3>
    //         <div className="flex items-center gap-1 text-green-600 text-sm">
    //           <TrendingUp size={16} />
    //           <span>+1.8%</span>
    //         </div>
    //       </div>

    //       <div className="bg-white p-6 rounded-xl border border-gray-200">
    //         <p className="text-sm text-gray-600 mb-1">Average Order Value</p>
    //         <h3 className="text-3xl font-bold text-gray-900 mb-2">$14.06</h3>
    //         <div className="flex items-center gap-1 text-red-600 text-sm">
    //           <TrendingDown size={16} />
    //           <span>-0.5%</span>
    //         </div>
    //       </div>

    //       <div className="bg-white p-6 rounded-xl border border-gray-200">
    //         <p className="text-sm text-gray-600 mb-1">New Customers</p>
    //         <h3 className="text-3xl font-bold text-gray-900 mb-2">312</h3>
    //         <div className="flex items-center gap-1 text-green-600 text-sm">
    //           <TrendingUp size={16} />
    //           <span>+5.2%</span>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Charts */}
    //     <div className="grid grid-cols-3 gap-6 mb-8">
    //       <div className="col-span-2 bg-white p-6 rounded-xl border border-gray-200">
    //         <div className="flex justify-between items-center mb-6">
    //           <div>
    //             <h3 className="text-lg font-semibold text-gray-900 mb-1">Sales Performance</h3>
    //             <p className="text-sm text-gray-600">Revenue trend for the selected period.</p>
    //           </div>
    //           <div className="flex gap-2">
    //             <button 
    //               onClick={() => setSalesView('daily')}
    //               className={`px-3 py-1 rounded text-sm ${salesView === 'daily' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
    //             >
    //               Daily
    //             </button>
    //             <button 
    //               onClick={() => setSalesView('weekly')}
    //               className={`px-3 py-1 rounded text-sm ${salesView === 'weekly' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
    //             >
    //               Weekly
    //             </button>
    //             <button 
    //               onClick={() => setSalesView('monthly')}
    //               className={`px-3 py-1 rounded text-sm ${salesView === 'monthly' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
    //             >
    //               Monthly
    //             </button>
    //           </div>
    //         </div>
    //         <ResponsiveContainer width="100%" height={300}>
    //           <LineChart data={getChartData()}>
    //             <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
    //             <XAxis dataKey="name" stroke="#9ca3af" />
    //             <YAxis stroke="#9ca3af" />
    //             <Tooltip 
    //               contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
    //               formatter={(value) => `$${value.toLocaleString()}`}
    //             />
    //             <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
    //           </LineChart>
    //         </ResponsiveContainer>
    //       </div>

    //       <div className="bg-white p-6 rounded-xl border border-gray-200">
    //         <h3 className="text-lg font-semibold text-gray-900 mb-1">Payment Mode Distribution</h3>
    //         <p className="text-sm text-gray-600 mb-6">$125k</p>
    //         <ResponsiveContainer width="100%" height={200}>
    //           <PieChart>
    //             <Pie
    //               data={paymentData}
    //               cx="50%"
    //               cy="50%"
    //               innerRadius={60}
    //               outerRadius={80}
    //               paddingAngle={5}
    //               dataKey="value"
    //             >
    //               {paymentData.map((entry, index) => (
    //                 <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
    //               ))}
    //             </Pie>
    //             <Tooltip formatter={(value) => `${value}%`} />
    //           </PieChart>
    //         </ResponsiveContainer>
    //         <div className="mt-4 space-y-2">
    //           {paymentData.map((item, idx) => (
    //             <div key={idx} className="flex items-center justify-between">
    //               <div className="flex items-center gap-2">
    //                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
    //                 <span className="text-sm text-gray-700">{item.name}</span>
    //               </div>
    //               <span className="text-sm font-medium text-gray-900">{item.value}%</span>
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     </div>

    //     {/* Top Products Table */}
    //     <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
    //       <div className="p-6 border-b border-gray-200">
    //         <h3 className="text-lg font-semibold text-gray-900">Top-Selling Products</h3>
    //       </div>
    //       <div className="overflow-x-auto">
    //         <table className="w-full">
    //           <thead className="bg-gray-50">
    //             <tr>
    //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product Name</th>
    //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
    //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity Sold</th>
    //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Revenue</th>
    //             </tr>
    //           </thead>
    //           <tbody className="divide-y divide-gray-200">
    //             {topProducts.map((product, idx) => (
    //               <tr key={idx} className="hover:bg-gray-50">
    //                 <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.name}</td>
    //                 <td className="px-6 py-4 text-sm text-gray-600">{product.sku}</td>
    //                 <td className="px-6 py-4 text-sm text-gray-600">{product.qty.toLocaleString()}</td>
    //                 <td className="px-6 py-4 text-sm font-medium text-gray-900">${product.revenue.toLocaleString()}</td>
    //               </tr>
    //             ))}
    //           </tbody>
    //         </table>
    //       </div>
    //     </div>
    //   </div>
    // </div>
  );
}

export default Report;