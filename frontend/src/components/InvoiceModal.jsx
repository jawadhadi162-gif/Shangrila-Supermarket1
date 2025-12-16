import React from "react";
import {
  FaPrint,
  FaFilePdf,
  FaTimes,
  FaStore,
  FaPhone,
  FaMapMarkerAlt,
  FaShoppingCart,
  FaRupeeSign,
  FaBarcode,
  FaReceipt,
} from "react-icons/fa";

export default function InvoiceModal({ isOpen, onClose, items, total }) {
  if (!isOpen) return null;

  // Generate invoice details
  const invoiceDate = new Date().toLocaleDateString("en-IN");
  const invoiceTime = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // Use stable invoice ID from first cart item
  const invoiceNumber =
    items && items.length > 0
      ? `SHANGRILA-${items[0]?.id || items[0]?._id || "0000"}`
      : "SHANGRILA-0000";

  // Supermarket Details
  const supermarketInfo = {
    name: "Shangrila Supermarket",
    address: "Alamdar Road Ghassing, Kharmang",
    phone: "+92 3417614817",
    email: "info@shangrilasupermarket.pk",
    gst: "GSTIN: 29ABCDE1234F1Z5",
    website: "www.shangrilasupermarket.pk",
    footerNote:
      "Goods once sold cannot be returned. Warranty as per manufacturer policy.",
  };

  // Print Invoice
  const handlePrint = () => {
    const printContent = document.getElementById("invoice-content").innerHTML;
    const originalContent = document.body.innerHTML;

    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  // Download Invoice as PDF
  const handleDownloadPDF = () => {
    handlePrint();
  };

  // Calculate GST (assuming 18% GST)
  const gstRate = 0.18;
  const gstAmount = total * gstRate;
  const subtotal = total - gstAmount;

  // Calculate item counts
  const itemCount = items
    ? items.reduce((sum, item) => sum + (item.quantity || 1), 0)
    : 0;

  return (
    <>
      {/* Modal Backdrop */}
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 ${
          isOpen ? "opacity-70" : "opacity-0 pointer-events-none"
        } z-40`}
        onClick={onClose}
      ></div>

      {/* Invoice Modal */}
      <div
        className={`fixed inset-0 flex items-center justify-center p-2 sm:p-4 transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        } z-50`}
      >
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl overflow-hidden max-h-[90vh] sm:max-h-[95vh] flex flex-col">
          {/* Header - Fixed */}
          <div className="bg-linear-to-r from-green-600 to-emerald-700 p-4 sm:p-6 text-white shrink-0">
            <div className="flex justify-between items-start">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 sm:mb-2">
                  <FaStore className="text-lg sm:text-xl md:text-2xl" />
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold truncate">
                    Shangrila Supermarket
                  </h1>
                </div>
                <p className="text-green-100 text-xs sm:text-sm">
                  Quality You Can Trust
                </p>
              </div>
              <button
                onClick={onClose}
                className="bg-white/20 hover:bg-white/30 p-1 sm:p-2 rounded-full transition-colors ml-2 shrink-0"
                aria-label="Close"
              >
                <FaTimes className="text-sm sm:text-base" />
              </button>
            </div>

            {/* Mobile header info */}
            <div className="mt-2 text-xs sm:text-sm flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaBarcode />
                <span className="font-semibold">{invoiceNumber}</span>
              </div>
              <div className="text-right">
                <div>{invoiceDate}</div>
                <div className="text-green-200">{invoiceTime}</div>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 sm:p-6" id="invoice-content">
              {/* Invoice Header - Desktop */}
              <div className="hidden sm:block text-center mb-4 sm:mb-6">
                <div className="inline-block bg-linear-to-r from-yellow-400 to-orange-500 text-white px-4 sm:px-6 py-1 sm:py-2 rounded-full font-bold text-base sm:text-lg mb-2 sm:mb-3">
                  <div className="flex items-center gap-2">
                    <FaReceipt />
                    <span>TAX INVOICE</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 text-sm mb-3 sm:mb-4">
                  <div className="text-left">
                    <p className="font-semibold text-gray-600">Invoice No:</p>
                    <p className="text-base sm:text-lg font-bold text-green-700">
                      {invoiceNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-600">Date & Time:</p>
                    <p className="font-bold">{invoiceDate}</p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {invoiceTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Supermarket Info */}
              <div className="bg-gray-50 p-3 sm:p-4 rounded-lg sm:rounded-xl mb-4 sm:mb-6 border border-gray-200">
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  <div className="flex items-start gap-2">
                    <FaStore className="text-green-600 mt-0.5 sm:mt-1 shrink-0" />
                    <span className="font-bold text-gray-800">
                      {supermarketInfo.name}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FaMapMarkerAlt className="text-green-600 mt-0.5 sm:mt-1 shrink-0" />
                    <span className="wrap-break-word">
                      {supermarketInfo.address}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FaPhone className="text-green-600 mt-0.5 sm:mt-1 shrink-0" />
                    <span>{supermarketInfo.phone}</span>
                  </div>
                  <div className="mt-1 sm:mt-2 pt-1 sm:pt-2 border-t border-gray-300">
                    <p className="text-xs text-gray-600">
                      {supermarketInfo.gst}
                    </p>
                  </div>
                </div>
              </div>

              {/* Items Summary for Mobile */}
              <div className="sm:hidden mb-4 bg-blue-50 p-3 rounded-lg border border-blue-200">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-gray-600">Items in Cart</p>
                    <p className="font-bold text-lg">{itemCount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Total Amount</p>
                    <p className="font-bold text-lg text-green-700 flex items-center gap-1">
                      <FaRupeeSign className="text-sm" />
                      {typeof total === "number" ? total.toFixed(2) : total}
                    </p>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="mb-4 sm:mb-6">
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <FaShoppingCart className="text-green-600" />
                  <h3 className="font-bold text-base sm:text-lg text-gray-800">
                    Items Purchased ({itemCount})
                  </h3>
                </div>

                <div className="overflow-x-auto -mx-2 sm:mx-0">
                  <div className="min-w-full inline-block align-middle">
                    <table className="w-full border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-green-50">
                          <th className="text-left p-2 sm:p-3 border-b font-semibold text-gray-700 whitespace-nowrap">
                            Item
                          </th>
                          <th className="text-center p-2 sm:p-3 border-b font-semibold text-gray-700 whitespace-nowrap">
                            Qty
                          </th>
                          <th className="text-right p-2 sm:p-3 border-b font-semibold text-gray-700 whitespace-nowrap">
                            Price
                          </th>
                          <th className="text-right p-2 sm:p-3 border-b font-semibold text-gray-700 whitespace-nowrap">
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {items && items.length > 0 ? (
                          items.map((item, index) => (
                            <tr
                              key={item.id ?? item._id ?? index}
                              className={
                                index % 2 === 0 ? "bg-gray-50" : "bg-white"
                              }
                            >
                              <td className="p-2 sm:p-3 border-b">
                                <div className="font-medium text-gray-800 truncate max-w-[100px] sm:max-w-none">
                                  {item.name}
                                </div>
                                {item.brand && (
                                  <div className="text-xs text-gray-600 truncate max-w-[100px] sm:max-w-none">
                                    {item.brand}
                                  </div>
                                )}
                              </td>
                              <td className="p-2 sm:p-3 border-b text-center text-gray-700 whitespace-nowrap">
                                x{item.quantity || 1}
                              </td>
                              <td className="p-2 sm:p-3 border-b text-right text-gray-700 whitespace-nowrap">
                                <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                                  <FaRupeeSign className="text-[10px] sm:text-xs" />
                                  {(item.price || 0).toFixed(2)}
                                </div>
                              </td>
                              <td className="p-2 sm:p-3 border-b text-right font-medium text-gray-800 whitespace-nowrap">
                                <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                                  <FaRupeeSign className="text-[10px] sm:text-xs" />
                                  {(
                                    (item.price || 0) * (item.quantity || 1)
                                  ).toFixed(2)}
                                </div>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan="4"
                              className="p-4 text-center text-gray-600"
                            >
                              No items in cart
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Totals Section */}
              <div className="bg-linear-to-r from-gray-50 to-green-50 p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl border border-green-200 mb-4 sm:mb-6">
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">
                      Subtotal:
                    </span>
                    <span className="font-semibold flex items-center gap-1 text-sm sm:text-base">
                      <FaRupeeSign className="text-xs sm:text-sm" />
                      {subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600">
                      GST (18%):
                    </span>
                    <span className="font-semibold flex items-center gap-1 text-sm sm:text-base">
                      <FaRupeeSign className="text-xs sm:text-sm" />
                      {gstAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="pt-2 sm:pt-3 border-t border-green-300">
                    <div className="flex justify-between items-center">
                      <span className="text-base sm:text-lg font-bold text-gray-800">
                        Grand Total:
                      </span>
                      <span className="text-xl sm:text-2xl md:text-3xl font-bold text-green-700 flex items-center gap-1">
                        <FaRupeeSign className="text-sm sm:text-base" />
                        {typeof total === "number" ? total.toFixed(2) : total}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="mb-4 sm:mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4 text-xs sm:text-sm">
                  <div className="bg-blue-50 p-2 sm:p-3 rounded-lg">
                    <p className="font-semibold text-blue-700 mb-0.5 sm:mb-1">
                      Payment Method
                    </p>
                    <p className="text-gray-800">Cash/Card/UPI</p>
                  </div>
                  <div className="bg-purple-50 p-2 sm:p-3 rounded-lg">
                    <p className="font-semibold text-purple-700 mb-0.5 sm:mb-1">
                      Status
                    </p>
                    <p className="text-green-600 font-semibold">PAID</p>
                  </div>
                </div>
              </div>

              {/* Terms and Footer */}
              <div className="text-center text-[10px] sm:text-xs text-gray-600 border-t pt-3 sm:pt-4">
                <p className="mb-1 sm:mb-2 font-medium">
                  Thank you for shopping with Shangrila Supermarket!
                </p>
                <p className="font-semibold mb-1 sm:mb-2 text-xs sm:text-sm">
                  📍 Visit us again for great deals and fresh products
                </p>
                <p className="mt-1 sm:mt-2 text-[10px] sm:text-xs">
                  For complaints or queries: {supermarketInfo.phone}
                </p>
                <p className="text-gray-500 mt-1 sm:mt-2 text-[9px] sm:text-xs italic">
                  {supermarketInfo.footerNote}
                </p>
                <p className="text-gray-400 mt-2 sm:mt-3 text-[9px] sm:text-xs">
                  This is a computer generated invoice. No signature required.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons - Fixed at Bottom */}
          <div className="bg-gray-50 p-3 sm:p-4 md:p-6 border-t shrink-0">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold transition-colors text-sm sm:text-base"
              >
                <FaPrint className="text-xs sm:text-sm" />
                <span className="truncate">Print</span>
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold transition-colors text-sm sm:text-base"
              >
                <FaFilePdf className="text-xs sm:text-sm" />
                <span className="truncate">Save PDF</span>
              </button>
              <button
                onClick={onClose}
                className="flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 text-white py-2 sm:py-3 px-3 sm:px-4 rounded-lg font-semibold transition-colors text-sm sm:text-base"
              >
                <FaTimes className="text-xs sm:text-sm" />
                <span className="truncate">Close</span>
              </button>
            </div>
            <div className="mt-2 text-center">
              <p className="text-[10px] sm:text-xs text-gray-500">
                Need help? Call: {supermarketInfo.phone}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #invoice-content,
          #invoice-content * {
            visibility: visible;
          }
          #invoice-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 20px;
            font-size: 12px !important;
          }
          #invoice-content .hidden {
            display: block !important;
          }
          #invoice-content .sm\\:hidden {
            display: none !important;
          }
          .bg-gradient-to-r {
            background: linear-gradient(to right, #059669, #047857) !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .bg-gray-50,
          .bg-green-50,
          .bg-blue-50,
          .bg-purple-50 {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          button,
          .bg-gray-50.p-3,
          .bg-gray-50.p-4,
          .bg-gray-50.p-6 {
            display: none !important;
          }
          .fixed {
            position: static !important;
          }
          .rounded-xl,
          .rounded-2xl,
          .rounded-lg {
            border-radius: 0 !important;
          }
          .shadow-2xl {
            box-shadow: none !important;
          }
          .overflow-hidden {
            overflow: visible !important;
          }
          .max-h-\\[90vh\\],
          .max-h-\\[95vh\\] {
            max-height: none !important;
          }
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          .text-3xl {
            font-size: 1.5rem;
          }
          .text-2xl {
            font-size: 1.25rem;
          }
          .text-xl {
            font-size: 1.125rem;
          }
        }

        /* Fix for Tailwind gradient classes */
        .from-green-600 {
          --tw-gradient-from: #059669;
        }
        .to-emerald-700 {
          --tw-gradient-to: #047857;
        }
        .from-yellow-400 {
          --tw-gradient-from: #fbbf24;
        }
        .to-orange-500 {
          --tw-gradient-to: #f97316;
        }
      `}</style>
    </>
  );
}
