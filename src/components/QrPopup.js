// src/components/QrPopup.js
import "./QrPopup.css";

const QrPopup = ({ show, onClose, qrImage }) => {
  if (!show) return null;

  return (
    <div className="qr-overlay">
      <div className="qr-box">
        <h1 className="qr-title">Payment</h1>

        <img src={qrImage} alt="QR Code" className="qr-image" />

        <p className="qr-text">Scan the Code 🔍</p>

        <button className="qr-back-btn" onClick={onClose}>
          Back
        </button>
      </div>
    </div>
  );
};

export default QrPopup;
