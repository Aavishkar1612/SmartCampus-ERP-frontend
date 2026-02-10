import { useState, useMemo } from "react";
import { Pencil, Trash2, IndianRupee, Sparkles } from "lucide-react";

export default function Fees() {
  const [search, setSearch] = useState("");

  const fees = [
    { class: "Class 1", tuition: 15000, exam: 2000, transport: 3000 },
    { class: "Class 2", tuition: 17000, exam: 2000, transport: 3000 },
    { class: "Class 3", tuition: 19000, exam: 2500, transport: 3500 },
  ];

  // Currency formatter
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  // Filtered list (memoized for performance)
  const filteredFees = useMemo(() => {
    return fees.filter((f) =>
      f.class.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, fees]);

  // Total revenue
  const totalRevenue = useMemo(() => {
    return fees.reduce(
      (sum, f) => sum + f.tuition + f.exam + f.transport,
      0
    );
  }, [fees]);

  // Highest fee
  const highestFee = useMemo(() => {
    return Math.max(
      ...fees.map((f) => f.tuition + f.exam + f.transport)
    );
  }, [fees]);

  return (
    <div className="p-6 space-y-8">
      

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard title="Total Classes" value={fees.length} />
        <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} />
        <StatCard title="Highest Fee" value={formatCurrency(highestFee)} />
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search class..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/3 px-4 py-2 border rounded focus:ring-2 focus:ring-purple-500 outline-none"
      />

      {/* Fee Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFees.length === 0 ? (
          <p className="text-gray-500 col-span-full text-center">
            No classes found.
          </p>
        ) : (
          filteredFees.map((f) => {
            const total = f.tuition + f.exam + f.transport;

            return (
              <div
                key={f.class}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition relative border-t-4 border-purple-600"
              >
                <h2 className="text-xl font-bold mb-2">{f.class}</h2>

                <div className="space-y-1 text-sm text-gray-600">
                  <p>Tuition: {formatCurrency(f.tuition)}</p>
                  <p>Exam: {formatCurrency(f.exam)}</p>
                  <p>Transport: {formatCurrency(f.transport)}</p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-purple-700 flex items-center gap-1">
                    <IndianRupee size={18} /> {formatCurrency(total)}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => alert(`Edit ${f.class}`)}
                      className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => alert(`Delete ${f.class}`)}
                      className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <span className="absolute top-3 right-3 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Active
                </span>
              </div>
            );
          })
        )}
      </div>

      
    </div>
  );
}

/* Stat Card Component */
function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold mt-1">{value}</h2>
    </div>
  );
}
