import "./ParentFees.css";
import { useState } from "react";

export default function ParentFees() {
  const [amount, setAmount] = useState("");

  return (
    <div className="fees-container">

      <h2 className="page-title">
        Fee Payment Portal
      </h2>

      <div className="fees-grid">

        {/* ================= Fee Summary ================= */}
        <div className="fees-card">
          <SectionTitle title="Fee Summary" />

          <FeeRow label="Total Fee" value="₹25,000" />
          <FeeRow label="Amount Paid" value="₹15,000" type="paid" />
          <FeeRow label="Pending Amount" value="₹10,000" type="pending" />

          <div className="academic-year">
            Academic Year: 2024–25
          </div>
        </div>

        {/* ================= Payment Section ================= */}
        <div className="fees-card">
          <SectionTitle title="Pay via UPI (Demo)" />

          <div className="input-group">
            <label>Enter Amount</label>
            <input
              type="number"
              placeholder="₹ Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="payment-section">

            {/* QR Code */}
            <div className="qr-section">
              <DemoQR />
              <p className="qr-text">
                Scan with GPay / PhonePe
              </p>
            </div>

            {/* Buttons */}
            <div className="button-section">
              <button className="btn btn-green">
                Pay with Google Pay
              </button>

              <button className="btn btn-blue">
                Pay using UPI ID
              </button>
            </div>
          </div>

          <p className="demo-note">
            ⚠ This is a demo interface. No real payment will be processed.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================= Helper Components ================= */

function SectionTitle({ title }) {
  return <h3 className="section-title">{title}</h3>;
}

function FeeRow({ label, value, type }) {
  return (
    <div className="fee-row">
      <span className="fee-label">{label}</span>
      <span className={`fee-value ${type}`}>
        {value}
      </span>
    </div>
  );
}

/* ================= Demo QR ================= */

function DemoQR() {
  return (
    <div className="demo-qr">
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className={Math.random() > 0.5 ? "qr-black" : "qr-white"}
        ></div>
      ))}
    </div>
  );
}