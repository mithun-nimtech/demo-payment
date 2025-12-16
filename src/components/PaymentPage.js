// src/components/PaymentPage.js

import { useEffect, useState } from "react";
import PaymentForm from "./PaymentForm";
import "../styles/PaymentPage.css";

const PaymentPage = () => {
  const [amountData, setAmountData] = useState({
    due_amount: 0,
    total_amount: 0,
  });

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/payment-amount/`)
      .then((res) => res.json())
      .then((data) =>
        setAmountData({
          due_amount: data.due_amount,
          total_amount: data.total_amount,
        })
      )
      .catch((err) => console.log("Amount fetch error:", err));
  }, []);

  return (
    <div className="payment-wrapper">

      <h1 className="payment-title">Payment</h1>

      <div className="payment-container">

        {/* LEFT SIDE FORM */}
        <div className="left-side">
          <PaymentForm />
        </div>

        {/* RIGHT SIDE AMOUNT CARDS */}
        <div className="right-side">

          <div className="amount-box">
            <h3>Due Amount</h3>
            <p className="rupee">₹{amountData.due_amount}</p>
          </div>

          <div className="amount-box">
            <h3>Total Amount</h3>
            <p className="rupee">₹{amountData.total_amount}</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default PaymentPage;
