import React, { useState, useMemo } from "react";
import {
  Calendar,
  FileText,
  Download,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  DollarSign,
  Package,
  Clock,
} from "lucide-react";

function formatCurrency(value = 0) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(value);
}

function formatTime(date) {
  return new Date(date).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function DailySalesPage() {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [sales, setSales] = useState([
    {
      id: 1,
      customer: "The Corner Pub",
      lager: 5,
      malt: 3,
      stout: 2,
      pos: 8500,
      transfer: 0,
      discount: 0,
      time: "2024-01-15T14:32:00",
    },
    {
      id: 2,
      customer: "Grill House",
      lager: 10,
      malt: 10,
      stout: 5,
      pos: 0,
      transfer: 22500,
      discount: 0,
      time: "2024-01-15T13:55:00",
    },
    {
      id: 3,
      customer: "City Bar",
      lager: 8,
      malt: 2,
      stout: 0,
      pos: 7000,
      transfer: 0,
      discount: 500,
      time: "2024-01-15T12:10:00",
    },
    {
      id: 4,
      customer: "The Local Spot",
      lager: 4,
      malt: 4,
      stout: 4,
      pos: 10800,
      transfer: 0,
      discount: 0,
      time: "2024-01-15T11:45:00",
    },
    {
      id: 5,
      customer: "Night Owl Lounge",
      lager: 12,
      malt: 5,
      stout: 8,
      pos: 0,
      transfer: 23750,
      discount: 0,
      time: "2024-01-15T10:21:00",
    },
  ]);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Calculate totals
  const totals = useMemo(() => {
    return sales.reduce(
      (acc, sale) => {
        acc.lager += sale.lager;
        acc.malt += sale.malt;
        acc.stout += sale.stout;
        acc.pos += sale.pos;
        acc.transfer += sale.transfer;
        acc.discount += sale.discount;
        acc.totalAmount += sale.pos + sale.transfer - sale.discount;
        return acc;
      },
      {
        lager: 0,
        malt: 0,
        stout: 0,
        pos: 0,
        transfer: 0,
        discount: 0,
        totalAmount: 0,
      }
    );
  }, [sales]);

  const totalUnits = totals.lager + totals.malt + totals.stout;

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setSales(sales.filter((s) => s.id !== deleteId));
    setShowDeleteModal(false);
    setDeleteId(null);
  };

  const exportToPDF = () => {
    alert("Exporting to PDF... (Integration required)");
  };

  const exportToExcel = () => {
    alert("Exporting to Excel... (Integration required)");
  };

  const handleNewSale = () => {
    alert("Navigate to Transaction page to create new sale");
  };

  // Function to add a new sale from receipt (can be called from parent component)
  const addSaleFromReceipt = (receiptData) => {
    const newSale = {
      id: Date.now(),
      customer: receiptData.customer,
      lager: receiptData.items
        .filter((i) => i.name.toLowerCase().includes("lager"))
        .reduce((sum, i) => sum + i.qty, 0),
      malt: receiptData.items
        .filter((i) => i.name.toLowerCase().includes("malt"))
        .reduce((sum, i) => sum + i.qty, 0),
      stout: receiptData.items
        .filter((i) => i.name.toLowerCase().includes("stout"))
        .reduce((sum, i) => sum + i.qty, 0),
      pos: receiptData.payments
        .filter((p) => p.method === "Card")
        .reduce((sum, p) => sum + p.amount, 0),
      transfer: receiptData.payments
        .filter((p) => p.method === "Bank Transfer")
        .reduce((sum, p) => sum + p.amount, 0),
      discount: 0, // Can be calculated from receiptData if available
      time: new Date().toISOString(),
    };
    setSales((prev) => [newSale, ...prev]);
  };

  // Expose this function to parent component
  if (typeof window !== "undefined") {
    window.addSaleFromReceipt = addSaleFromReceipt;
  }

  return (
    <div className="mt-17 min-h-screen bg-linear-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-2">
                Daily Sales Book
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Track and manage all sales transactions for the day
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-linear-to-br from-emerald-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium opacity-90">
                  Total Sales
                </span>
                <DollarSign size={20} />
              </div>
              <p className="text-2xl font-bold">
                {formatCurrency(totals.totalAmount)}
              </p>
              <p className="text-xs opacity-75 mt-1">
                {sales.length} transactions
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Units
                </span>
                <Package className="text-blue-600" size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {totalUnits}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                L: {totals.lager} M: {totals.malt} S: {totals.stout}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  POS Payments
                </span>
                <TrendingUp className="text-purple-600" size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totals.pos)}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Transfers
                </span>
                <TrendingUp className="text-green-600" size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(totals.transfer)}
              </p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={exportToPDF}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition shadow-sm"
            >
              <FileText size={18} />
              Export PDF
            </button>
            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition shadow-sm"
            >
              <Download size={18} />
              Export Excel
            </button>
          </div>

          <button
            onClick={handleNewSale}
            className="flex items-center justify-center gap-2 px-6 py-2.5 bg-linear-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg font-semibold shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
          >
            <Plus size={20} />
            New Sale
          </button>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-linear-to-r from-emerald-600 to-green-600 text-white">
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Customer Name
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">
                    Lager
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">
                    Malt
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">
                    Stout
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">
                    POS
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">
                    Transfer
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">
                    Discount
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider">
                    Total (₦)
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider hidden md:table-cell">
                    Time
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {sales.length === 0 ? (
                  <tr>
                    <td
                      colSpan="10"
                      className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                    >
                      No sales recorded for this date
                    </td>
                  </tr>
                ) : (
                  sales.map((sale) => (
                    <tr
                      key={sale.id}
                      className="hover:bg-emerald-50 dark:hover:bg-gray-700/50 transition"
                    >
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">
                          {sale.customer}
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-gray-600 dark:text-gray-300">
                        {sale.lager}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-gray-600 dark:text-gray-300">
                        {sale.malt}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-gray-600 dark:text-gray-300">
                        {sale.stout}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-gray-600 dark:text-gray-300">
                        {sale.pos.toLocaleString()}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-gray-600 dark:text-gray-300 hidden lg:table-cell">
                        {sale.transfer.toLocaleString()}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-gray-600 dark:text-gray-300 hidden lg:table-cell">
                        {sale.discount.toLocaleString()}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right">
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                          {formatCurrency(
                            sale.pos + sale.transfer + sale.discount 
                          )}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400 hidden md:table-cell">
                        <div className="flex items-center gap-1 text-sm">
                          <Clock size={14} />
                          {formatTime(sale.time)}
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400 transition"
                            title="Edit"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(sale.id)}
                            className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600 dark:text-red-400 transition"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

              {sales.length > 0 && (
                <tfoot className="bg-linear-to-r from-emerald-100 to-green-100 dark:from-emerald-900/20 dark:to-green-900/20">
                  <tr className="font-bold">
                    <td className="px-4 sm:px-6 py-4 text-gray-900 dark:text-white">
                      TOTALS
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right text-gray-900 dark:text-white">
                      {totals.lager}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right text-gray-900 dark:text-white">
                      {totals.malt}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right text-gray-900 dark:text-white">
                      {totals.stout}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right text-gray-900 dark:text-white">
                      {totals.pos.toLocaleString()}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right text-gray-900 dark:text-white hidden lg:table-cell">
                      {totals.transfer.toLocaleString()}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right text-gray-900 dark:text-white hidden lg:table-cell">
                      {totals.discount.toLocaleString()}
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <span className="text-emerald-700 dark:text-emerald-400 text-lg">
                        {formatCurrency(totals.totalAmount)}
                      </span>
                    </td>
                    <td className="hidden md:table-cell"></td>
                    <td></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>

        {/* Summary Cards Below Table */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
              Payment Breakdown
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  POS Payments:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(totals.pos)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Bank Transfers:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(totals.transfer)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  Total:
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {formatCurrency(totals.pos + totals.transfer)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
              Product Summary
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Lager Units:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {totals.lager}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Malt Units:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {totals.malt}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Stout Units:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {totals.stout}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  Total Units:
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {totalUnits}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-linear-to-br from-emerald-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-sm font-semibold opacity-90 mb-3">
              Net Revenue
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm opacity-90">
                <span>Gross Sales:</span>
                <span>{formatCurrency(totals.pos + totals.transfer)}</span>
              </div>
              <div className="flex justify-between text-sm opacity-90">
                <span>Discounts:</span>
                <span>-{formatCurrency(totals.discount)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/30">
                <span className="font-bold">Net Total:</span>
                <span className="font-bold text-xl">
                  {formatCurrency(totals.totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowDeleteModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="text-red-600" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Delete Sale?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Are you sure you want to delete this sale record? This action
                cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 font-medium transition"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold shadow-lg shadow-red-600/30 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
