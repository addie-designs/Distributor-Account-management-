import React, { useState, useMemo, useRef } from "react";
import { Printer, X, ArrowLeft } from "lucide-react";

const PAYMENT_METHODS = ["Cash", "Card", "Bank Transfer", "Debit", "Deposit"];

function formatCurrency(value = 0) {
  return "₦" + Number(value).toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function TransactionPage() {
  const [viewMode, setViewMode] = useState("transaction");
  const [completedSale, setCompletedSale] = useState(null);
  const printRef = useRef(null);

  const [items, setItems] = useState([
    { id: Date.now(), name: "IPA Keg (50L)", qty: 1, unitPrice: 70000.0 },
  ]);

  const [payments, setPayments] = useState([
    { id: Date.now() + 1, method: "Cash", amount: 0 },
  ]);

  const [customer, setCustomer] = useState("");
  const [notes, setNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const subtotal = useMemo(() => {
    return items.reduce((s, it) => {
      const qty = Number(it.qty) || 0;
      const up = Number(it.unitPrice) || 0;
      return s + qty * up;
    }, 0);
  }, [items]);

  // No tax — total equals subtotal
  const total = subtotal;

  const totalPaid = useMemo(() => {
    return payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
  }, [payments]);

  const balance = useMemo(() => total - totalPaid, [total, totalPaid]);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), name: "", qty: 1, unitPrice: 0.0 },
    ]);
  };

  const updateItem = (id, field, value) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, [field]: value } : it))
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const addPayment = () => {
    setPayments((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), method: "Cash", amount: 0 },
    ]);
  };

  const updatePayment = (id, field, value) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const removePayment = (id) => {
    setPayments((prev) => prev.filter((p) => p.id !== id));
  };

  const validateBeforeComplete = () => {
    if (!customer.trim()) {
      alert("Enter customer name or select an existing customer.");
      return false;
    }
    if (items.length === 0) {
      alert("Add at least one sold item.");
      return false;
    }
    for (const it of items) {
      if (!it.name.trim()) {
        alert("Each item must have a product name.");
        return false;
      }
      if ((Number(it.qty) || 0) <= 0) {
        alert("Quantity must be greater than zero for all items.");
        return false;
      }
      if ((Number(it.unitPrice) || 0) < 0) {
        alert("Unit price cannot be negative.");
        return false;
      }
    }
    return true;
  };

  const handleCompleteSale = async () => {
    if (!validateBeforeComplete()) return;

    if (totalPaid < total) {
      const proceed = window.confirm(
        `Total paid (${formatCurrency(totalPaid)}) is less than total (${formatCurrency(
          total
        )}). Do you want to complete and record a balance?`
      );
      if (!proceed) return;
    }

    setIsSaving(true);

    try {
      await new Promise((r) => setTimeout(r, 700));

      const saleData = {
        receiptId: `#${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        customer: customer.trim(),
        date: new Date().toLocaleString("en-NG", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        items: items.map((it) => ({
          name: it.name.trim(),
          qty: Number(it.qty),
          unitPrice: Number(it.unitPrice),
          total: Number(it.qty) * Number(it.unitPrice),
        })),
        payments: payments.map((p) => ({
          method: p.method,
          amount: Number(p.amount) || 0,
        })),
        subtotal,
        total,
        totalPaid,
        balance,
        notes: notes.trim(),
      };

      setCompletedSale(saleData);
      setViewMode("receipt");
    } catch (err) {
      console.error(err);
      alert("Failed to record sale");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveDraft = () => {
    console.log("Draft saved:", { customer, items, payments, subtotal, total, totalPaid, balance, notes });
    alert("Draft saved locally");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewTransaction = () => {
    setViewMode("transaction");
    setCompletedSale(null);
    setCustomer("");
    setNotes("");
    setItems([{ id: Date.now(), name: "", qty: 1, unitPrice: 0 }]);
    setPayments([{ id: Date.now() + 1, method: "Cash", amount: 0 }]);
  };

  // ── Receipt ──────────────────────────────────────────────────────────────
  if (viewMode === "receipt" && completedSale) {
    return (
      <div className="mt-17 min-h-screen bg-gray-100 dark:bg-gray-900 font-sans text-gray-900 dark:text-white">
        <div className="max-w-4xl mx-auto py-10 px-4">
          <style>{`
            @media print {
              .no-print { display: none !important; }
              body { background: white !important; }
            }
          `}</style>

          {/* Header */}
          <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-emerald-600 text-white">
                <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold">The Craft Keg Co.</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">123 Hops Lane, Beertown, BR 54321</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">contact@craftkeg.co | (555) 123-4567</p>
              </div>
            </div>
            <div className="mt-6 sm:mt-0 text-left sm:text-right">
              <h1 className="text-4xl font-black tracking-tight text-emerald-600">RECEIPT</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">Thank you for your business.</p>
            </div>
          </header>

          {/* Customer Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">Customer Name</p>
              <p className="text-lg font-medium">{completedSale.customer}</p>
            </div>
            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">Receipt ID</p>
              <p className="text-lg font-medium">{completedSale.receiptId}</p>
            </div>
            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">Distributor</p>
              <p className="text-lg font-medium">The Craft Keg Co.</p>
            </div>
            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">Date</p>
              <p className="text-lg font-medium">{completedSale.date}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="mt-10 overflow-x-auto" ref={printRef}>
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b bg-emerald-600 text-white">
                  <th className="px-4 py-3 text-sm font-medium uppercase tracking-wider text-left">Item</th>
                  <th className="px-4 py-3 text-sm font-medium uppercase tracking-wider text-right">Qty</th>
                  <th className="px-4 py-3 text-sm font-medium uppercase tracking-wider text-right">Unit Price</th>
                  <th className="px-4 py-3 text-sm font-medium uppercase tracking-wider text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {completedSale.items.map((item, idx) => (
                  <tr key={idx} className="border-b">
                    <td className="px-4 py-3">{item.name}</td>
                    <td className="px-4 py-3 text-right">{item.qty}</td>
                    <td className="px-4 py-3 text-right">{formatCurrency(item.unitPrice)}</td>
                    <td className="px-4 py-3 text-right">{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals — no tax row */}
          <div className="mt-10 max-w-sm ml-auto">
            <div className="flex justify-between py-4 text-xl font-bold border-t">
              <span>Grand Total</span>
              <span>{formatCurrency(completedSale.total)}</span>
            </div>
          </div>

          {/* Payment Details */}
          <div className="mt-10 border-t pt-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Payment Details</h3>
            <div className="mt-4 space-y-2">
              {completedSale.payments.map((payment, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{payment.method}</span>
                  <span>{formatCurrency(payment.amount)}</span>
                </div>
              ))}
              {completedSale.balance > 0 && (
                <div className="flex justify-between font-semibold text-red-600">
                  <span>Outstanding Balance</span>
                  <span>{formatCurrency(completedSale.balance)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          {completedSale.notes && (
            <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Notes:</strong> {completedSale.notes}
              </p>
            </div>
          )}

          <footer className="mt-12 text-center text-gray-500 text-sm">
            <p>We appreciate your business! Please contact us with any questions.</p>
          </footer>

          {/* Action Buttons */}
          <div className="flex justify-between gap-4 mt-8 no-print">
            <button
              onClick={handleNewTransaction}
              className="px-6 py-3 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              New Transaction
            </button>
            <button
              onClick={handlePrint}
              className="px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-2"
            >
              <Printer size={20} />
              Print Receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Transaction Form ──────────────────────────────────────────────────────
  return (
    <div className="mt-17 min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">Record New Sale</h1>
            <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
              Create a sale, accept payments, and generate a receipt.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs text-slate-500 dark:text-slate-400">Today</span>
              <span className="font-medium">{new Date().toLocaleString()}</span>
            </div>
            <button
              onClick={handleSaveDraft}
              className="px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Save Draft
            </button>
            <button
              onClick={handleCompleteSale}
              disabled={isSaving}
              className="px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Complete Sale"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT: Customer + Payments + Summary */}
          <div className="lg:col-span-1 space-y-6">

            {/* Customer & Payment */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold mb-3">Customer & Payment</h2>

              <label className="block text-sm mb-2">
                <span className="text-sm font-medium">Customer Name</span>
                <input
                  type="text"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="Customer name or search..."
                  className="mt-1 block w-full rounded-md border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </label>

              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium">Payment Methods</h3>
                  <button
                    type="button"
                    onClick={addPayment}
                    className="text-xs px-2 py-1 bg-emerald-50 text-emerald-700 rounded hover:bg-emerald-100"
                  >
                    + Add
                  </button>
                </div>
                <div className="space-y-2">
                  {payments.map((p) => (
                    <div key={p.id} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-6">
                        <select
                          value={p.method}
                          onChange={(e) => updatePayment(p.id, "method", e.target.value)}
                          className="w-full rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                          {PAYMENT_METHODS.map((m) => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-5">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={p.amount}
                          onChange={(e) => updatePayment(p.id, "amount", e.target.value)}
                          className="w-full rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          placeholder="Amount"
                        />
                      </div>
                      <div className="col-span-1 text-right">
                        <button
                          onClick={() => removePayment(p.id)}
                          className="text-red-600 hover:text-red-700 text-xl"
                          aria-label="Remove payment"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <label className="block mt-4 text-sm">
                <span className="text-sm font-medium">Notes (optional)</span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  rows={3}
                  placeholder="Add any specific comments..."
                />
              </label>
            </div>

            {/* Summary — no tax row */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-semibold mb-3">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-baseline">
                  <span className="text-lg font-bold">Grand Total</span>
                  <span className="text-lg font-bold">{formatCurrency(total)}</span>
                </div>

                <div className="border-t border-dashed my-2"></div>

                <div className="flex justify-between mt-2">
                  <span className="text-sm">Total Paid</span>
                  <span className="font-medium">{formatCurrency(totalPaid)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm">Balance</span>
                  <span className={`font-medium ${balance > 0 ? "text-red-600" : "text-emerald-600"}`}>
                    {formatCurrency(balance)}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <button
                  onClick={handleCompleteSale}
                  disabled={isSaving}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-white font-semibold disabled:opacity-50 shadow-lg shadow-emerald-600/30"
                >
                  {isSaving ? "Processing..." : "Complete Sale & Receipt"}
                </button>
                <button
                  onClick={handleSaveDraft}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700"
                >
                  Save as Draft
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Items / Products */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Products Sold</h2>
                <button
                  onClick={addItem}
                  className="text-sm px-3 py-2 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-medium"
                >
                  + Add Item
                </button>
              </div>

              <div className="space-y-3">
                {items.map((it) => (
                  <div key={it.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-end p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                    <div className="md:col-span-5">
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Product</label>
                      <input
                        value={it.name}
                        onChange={(e) => updateItem(it.id, "name", e.target.value)}
                        className="mt-1 block w-full rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-slate-800"
                        placeholder="Product name"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Qty</label>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={it.qty}
                        onChange={(e) => updateItem(it.id, "qty", Number(e.target.value))}
                        className="mt-1 block w-full rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Unit Price (₦)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={it.unitPrice}
                        onChange={(e) => updateItem(it.id, "unitPrice", Number(e.target.value))}
                        className="mt-1 block w-full rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs font-medium text-slate-600 dark:text-slate-400">Total</label>
                      <div className="mt-1 text-sm font-semibold py-2">
                        {formatCurrency((Number(it.qty) || 0) * (Number(it.unitPrice) || 0))}
                      </div>
                    </div>
                    <div className="md:col-span-1 flex items-end justify-center md:justify-end">
                      <button
                        onClick={() => removeItem(it.id)}
                        className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded"
                        aria-label="Remove item"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Items Preview Table */}
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-sm border border-slate-200 dark:border-slate-700 overflow-auto">
              <h3 className="text-sm font-semibold mb-3">Line Items Preview</h3>
              <div className="w-full overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="text-left text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-3 py-2">Product</th>
                      <th className="px-3 py-2 text-right">Qty</th>
                      <th className="px-3 py-2 text-right">Unit Price</th>
                      <th className="px-3 py-2 text-right">Line Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((it) => (
                      <tr key={it.id} className="border-t border-slate-100 dark:border-slate-700">
                        <td className="px-3 py-2">{it.name || "—"}</td>
                        <td className="px-3 py-2 text-right">{it.qty}</td>
                        <td className="px-3 py-2 text-right">{formatCurrency(it.unitPrice)}</td>
                        <td className="px-3 py-2 text-right font-medium">
                          {formatCurrency((Number(it.qty) || 0) * (Number(it.unitPrice) || 0))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}