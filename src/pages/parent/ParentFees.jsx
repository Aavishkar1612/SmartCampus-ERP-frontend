export default function ParentFees() {
  return (
    <div className="mt-16 ml-12 mr-12 max-w-5xl space-y-12">

      {/* ===== Page Title ===== */}
      <h2 className="text-sm uppercase tracking-[0.35em] text-gray-500 text-center">
        Fee Payment Portal
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {/* ================= Fee Summary ================= */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 space-y-6">
          <SectionTitle title="Fee Summary" />

          <FeeRow label="Total Fee" value="₹25,000" />
          <FeeRow label="Amount Paid" value="₹15,000" valueClass="text-emerald-400" />
          <FeeRow label="Pending Amount" value="₹10,000" valueClass="text-red-400" />

          <div className="text-xs text-gray-400 pt-2 border-t border-slate-700">
            Academic Year: 2024–25
          </div>
        </div>

        {/* ================= Payment Section ================= */}
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 space-y-6">
          <SectionTitle title="Pay via UPI (Demo)" />

          {/* Amount Input */}
          <div>
            <label className="text-xs text-gray-400 uppercase tracking-widest">
              Enter Amount
            </label>
            <input
              type="number"
              placeholder="₹ Amount"
              className="mt-2 w-full bg-slate-800 border border-slate-700 rounded px-4 py-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* QR + Buttons */}
          <div className="grid grid-cols-2 gap-6 items-center">

            {/* ===== Demo QR Code ===== */}
            <div className="flex flex-col items-center space-y-2">
              <DemoQR />
              <p className="text-xs text-gray-400">
                Scan with GPay / PhonePe
              </p>
            </div>

            {/* ===== Payment Buttons ===== */}
            <div className="space-y-3">
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-medium transition">
                Pay with Google Pay
              </button>

              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition">
                Pay using UPI ID
              </button>
            </div>
          </div>

          {/* Demo Note */}
          <p className="text-xs text-gray-400 border-t border-slate-700 pt-3">
            ⚠ This is a demo interface. No real payment will be processed.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================= Helper Components ================= */

function SectionTitle({ title }) {
  return (
    <h3 className="text-xs uppercase tracking-widest text-gray-400 border-b border-slate-700 pb-2">
      {title}
    </h3>
  );
}

function FeeRow({ label, value, valueClass = "text-gray-200" }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-400">{label}</span>
      <span className={`font-semibold ${valueClass}`}>{value}</span>
    </div>
  );
}

/* ================= Demo QR Component ================= */
/* (Fake QR – perfect for demos & client presentations) */

function DemoQR() {
  return (
    <div className="w-40 h-40 bg-white rounded-lg p-3 grid grid-cols-5 grid-rows-5 gap-1">
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className={`${
            Math.random() > 0.5 ? "bg-black" : "bg-white"
          }`}
        ></div>
      ))}
    </div>
  );
}
