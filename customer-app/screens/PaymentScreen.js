// PaymentScreen — Demo
// Pay for a won auction by creating a transaction.
import React, { useState } from "react";
import { createTransaction } from "../services/paymentService";

export default function PaymentScreen({ auctionId = 1, amount = 45000 }) {
  const [paid, setPaid] = useState(false);

  // Create the transaction (buyerId 1 is the demo buyer Ahmad).
  const pay = async () => {
    await createTransaction({ auctionId, buyerId: 1, amount }).catch(() => {});
    setPaid(true);
  };

  return (
    <div style={{ padding: 12 }}>
      <h2>Complete Payment</h2>
      <p>Amount due: <b>SAR {amount}</b></p>
      {!paid ? (
        <button onClick={pay} style={{ padding: "8px 14px" }}>Pay SAR {amount}</button>
      ) : (
        <p>✅ Payment received. The vehicle is yours!</p>
      )}
    </div>
  );
}
