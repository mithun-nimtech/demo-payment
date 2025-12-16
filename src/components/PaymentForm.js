import { useState } from "react";
import QrPopup from "./QrPopup";
import qrExample from "../assets/qr-code.png"; // ⭐ Your uploaded QR image
import "../styles/PaymentForm.css";

const PaymentForm = ({ amount }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    street: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
    address: "",
    userAmount: "",
  });

  const [showQR, setShowQR] = useState(false); // ⭐ Popup Controller

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePay = (e) => {
    e.preventDefault();

    // Optional validation for amount
    if (!formData.userAmount || formData.userAmount <= 0) {
      alert("Please enter a valid amount!");
      return;
    }

    // Open QR Popup
    setShowQR(true);
  };

  return (
    <>
      <form className="payment-form" onSubmit={handlePay}>
        <h1 className="title">Payment</h1>

        <label>Full Name</label>
        <input name="fullName" value={formData.fullName} onChange={handleChange} />

        <label>Street Address</label>
        <input name="street" value={formData.street} onChange={handleChange} />

        <label>City</label>
        <input name="city" value={formData.city} onChange={handleChange} />

        <label>State</label>
        <input name="state" value={formData.state} onChange={handleChange} />

        <label>Country</label>
        <input name="country" value={formData.country} onChange={handleChange} />

        <label>Pin Code</label>
        <input name="pinCode" value={formData.pinCode} onChange={handleChange} />

        {/* ⭐ AMOUNT FIELD */}
        <label>Amount</label>
        <input
          type="number"
          name="userAmount"
          value={formData.userAmount}
          onChange={handleChange}
          placeholder="Enter Amount"
        />

        <label>Address</label>
        <textarea name="address" value={formData.address} onChange={handleChange} />

        <div className="wallets">
          <span>Paytm</span>
          <span>GPay</span>
          <span>PhonePe</span>
        </div>

        <button className="pay-btn">Pay</button>
      </form>

      {/* ⭐ QR POPUP */}
      <QrPopup
        show={showQR}
        onClose={() => setShowQR(false)}
        qrImage={qrExample}
      />
    </>
  );
};

export default PaymentForm;
