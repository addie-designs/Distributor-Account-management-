import React, { useState, useMemo } from "react";
import {
  Search,
  Download,
  Plus,
  ChevronLeft,
  ChevronRight,
  Edit2,
  Trash2,
  X,
  Package,
  TrendingDown,
  AlertTriangle,
} from "lucide-react";

function Inventory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const itemsPerPage = 5;

  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    category: "Beer",
    opening: 0,
    received: 0,
    unitPrice: 0,
    image: "",
  });

  const [inventory, setInventory] = useState([
    {
      id: 1,
      name: "IPA - 6 Pack Cans",
      sku: "BRW-IPA-001",
      category: "Beer",
      opening: 1200,
      received: 250,
      closing: 1150,
      unitPrice: 12500,
      image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=100&h=100&fit=crop",
      status: "In Stock",
    },
    {
      id: 2,
      name: "Stout - Keg",
      sku: "BRW-STK-005",
      category: "Beer",
      opening: 50,
      received: 10,
      closing: 45,
      unitPrice: 150000,
      image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=100&h=100&fit=crop",
      status: "Low Stock",
    },
    {
      id: 3,
      name: "Apple Cider - 4 Pack",
      sku: "CDR-APL-002",
      category: "Cider",
      opening: 800,
      received: 0,
      closing: 720,
      unitPrice: 10000,
      image: "https://images.unsplash.com/photo-1570689190441-d0b8e8240b15?w=100&h=100&fit=crop",
      status: "In Stock",
    },
    {
      id: 4,
      name: "Branded T-Shirt (L)",
      sku: "MER-TSH-011",
      category: "Merchandise",
      opening: 25,
      received: 0,
      closing: 23,
      unitPrice: 25000,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
      status: "Low Stock",
    },
    {
      id: 5,
      name: "Pilsner - 6 Pack Cans",
      sku: "BRW-PLS-003",
      category: "Beer",
      opening: 0,
      received: 0,
      closing: 0,
      unitPrice: 11000,
      image: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=100&h=100&fit=crop",
      status: "Out of Stock",
    },
  ]);

  const formatNaira = (value) =>
    "₦" + Number(value).toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const calculateAvailable = (item) => item.opening + item.received;

  const getStatus = (available) => {
    if (available === 0) return "Out of Stock";
    if (available < 50) return "Low Stock";
    return "In Stock";
  };

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [inventory, searchQuery, categoryFilter, statusFilter]);

  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage);
  const paginatedInventory = filteredInventory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = useMemo(() => {
    const totalSKUs = inventory.length;
    const totalUnits = inventory.reduce((sum, item) => sum + calculateAvailable(item), 0);
    const stockValue = inventory.reduce((sum, item) => sum + calculateAvailable(item) * item.unitPrice, 0);
    const lowStock = inventory.filter((item) => item.status === "Low Stock").length;
    return { totalSKUs, totalUnits, stockValue, lowStock };
  }, [inventory]);

  const handleReceivedChange = (id, value) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const received = parseInt(value) || 0;
          const available = item.opening + received;
          return { ...item, received, status: getStatus(available) };
        }
        return item;
      })
    );
  };

  const toggleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedItems.length === paginatedInventory.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(paginatedInventory.map((item) => item.id));
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.sku) {
      alert("Please fill in product name and SKU");
      return;
    }
    const available = parseInt(newProduct.opening) + parseInt(newProduct.received);
    const product = {
      id: Date.now(),
      name: newProduct.name,
      sku: newProduct.sku,
      category: newProduct.category,
      opening: parseInt(newProduct.opening) || 0,
      received: parseInt(newProduct.received) || 0,
      closing: parseInt(newProduct.opening) || 0,
      unitPrice: parseFloat(newProduct.unitPrice) || 0,
      image:
        newProduct.image ||
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=100&h=100&fit=crop",
      status: getStatus(available),
    };
    setInventory((prev) => [product, ...prev]);
    setShowAddModal(false);
    setNewProduct({ name: "", sku: "", category: "Beer", opening: 0, received: 0, unitPrice: 0, image: "" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      setInventory((prev) => prev.filter((item) => item.id !== id));
      setSelectedItems((prev) => prev.filter((i) => i !== id));
    }
  };

  const handleExportCSV = () => {
    alert("Exporting to CSV... (Integration required)");
  };

  const getStatusBadge = (status) => {
    const styles = {
      "In Stock": "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
      "Low Stock": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
      "Out of Stock": "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
    };
    return styles[status] || styles["In Stock"];
  };

  return (
    <div className="mt-17 min-h-screen bg-linear-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2">
                Inventory Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage and track all goods, stock levels, and inventory value.
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg font-semibold shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
            >
              <Plus size={20} />
              Add New Stock
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total SKUs</span>
                <Package className="text-blue-600" size={20} />
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalSKUs}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Available Units</span>
                <Package className="text-green-600" size={20} />
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.totalUnits.toLocaleString()}
              </p>
            </div>

            <div className="bg-linear-to-br from-emerald-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium opacity-90">Stock Value</span>
                <TrendingDown size={20} />
              </div>
              <p className="text-3xl font-bold">{formatNaira(stats.stockValue)}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Low Stock Items</span>
                <AlertTriangle className="text-yellow-600" size={20} />
              </div>
              <p className="text-3xl font-bold text-yellow-600">{stats.lowStock}</p>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-transparent focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  placeholder="Search by product name or SKU..."
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <select
                value={categoryFilter}
                onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
                className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 cursor-pointer focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="All">Category: All</option>
                <option value="Beer">Beer</option>
                <option value="Cider">Cider</option>
                <option value="Merchandise">Merchandise</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                className="px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 cursor-pointer focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="All">Status: All</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition"
              >
                <Download size={18} />
                Export CSV
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-linear-to-r from-emerald-600 to-green-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <input
                      type="checkbox"
                      checked={selectedItems.length === paginatedInventory.length && paginatedInventory.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-white/30 text-emerald-600 focus:ring-emerald-500"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Opening</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Received</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Available</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Closing</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">Unit Price</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {paginatedInventory.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                      No items found matching your criteria
                    </td>
                  </tr>
                ) : (
                  paginatedInventory.map((item) => {
                    const available = calculateAvailable(item);
                    return (
                      <tr key={item.id} className="hover:bg-emerald-50 dark:hover:bg-gray-700/50 transition">
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedItems.includes(item.id)}
                            onChange={() => toggleSelectItem(item.id)}
                            className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="h-10 w-10 rounded object-cover" />
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white">{item.name}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">{item.sku}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{item.category}</td>
                        <td className="px-6 py-4 text-right text-gray-700 dark:text-gray-300">
                          {item.opening.toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="number"
                            value={item.received}
                            onChange={(e) => handleReceivedChange(item.id, e.target.value)}
                            className="w-20 px-2 py-1 text-right border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                            min="0"
                          />
                        </td>
                        <td className="px-6 py-4 text-right font-bold text-gray-900 dark:text-white">
                          {available.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-right text-gray-700 dark:text-gray-300">
                          {item.closing.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                          {formatNaira(item.unitPrice)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400 transition" title="Edit">
                              <Edit2 size={18} />
                            </button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400 transition" title="Delete">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredInventory.length > 0 && (
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing{" "}
                <span className="font-semibold">{(currentPage - 1) * itemsPerPage + 1}</span>{" "}
                to{" "}
                <span className="font-semibold">{Math.min(currentPage * itemsPerPage, filteredInventory.length)}</span>{" "}
                of{" "}
                <span className="font-semibold">{filteredInventory.length}</span>{" "}
                results
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft size={20} />
                </button>
                {[...Array(totalPages)].map((_, idx) => {
                  const pageNum = idx + 1;
                  if (pageNum === 1 || pageNum === totalPages || (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)) {
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-4 py-2 border rounded-lg transition ${currentPage === pageNum ? "bg-emerald-600 text-white border-emerald-600" : "border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"}`}
                      >
                        {pageNum}
                      </button>
                    );
                  } else if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                    return <span key={pageNum} className="px-2">...</span>;
                  }
                  return null;
                })}
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Stock Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setShowAddModal(false)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Stock</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Product Name *</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    placeholder="e.g., IPA - 6 Pack Cans"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">SKU *</label>
                  <input
                    type="text"
                    value={newProduct.sku}
                    onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    placeholder="e.g., BRW-IPA-001"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="Beer">Beer</option>
                  <option value="Cider">Cider</option>
                  <option value="Merchandise">Merchandise</option>
                  <option value="Wine">Wine</option>
                  <option value="Spirits">Spirits</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Opening Stock</label>
                  <input
                    type="number"
                    value={newProduct.opening}
                    onChange={(e) => setNewProduct({ ...newProduct, opening: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Received Stock</label>
                  <input
                    type="number"
                    value={newProduct.received}
                    onChange={(e) => setNewProduct({ ...newProduct, received: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Unit Price (₦)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newProduct.unitPrice}
                    onChange={(e) => setNewProduct({ ...newProduct, unitPrice: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    min="0"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Image URL (optional)</label>
                <input
                  type="text"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleAddProduct}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg font-semibold shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
                >
                  <Plus size={20} />
                  Add Stock
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg font-semibold transition-all hover:scale-105"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inventory;