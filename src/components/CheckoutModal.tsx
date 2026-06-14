"use client";

import { useState } from "react";
import { Product } from "@/lib/mockData";
import { X, ShieldCheck, CreditCard, ChevronRight, Lock, Printer } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Product[];
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onClearCart
}: CheckoutModalProps) {
  const [step, setStep] = useState(1); // 1: Collector Info, 2: Settlement Terms, 3: Allocation Complete
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    vaultAddress: "",
    paymentMethod: "wire"
  });

  if (!isOpen) return null;

  const calculateTotal = () => {
    const total = cartItems.reduce((acc, item) => {
      const num = parseInt(item.price.replace(/[£,]/g, ""), 10);
      return acc + (isNaN(num) ? 0 : num);
    }, 0);
    return `£${total.toLocaleString()}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleCompleteCheckout = () => {
    setStep(3);
    // Execute clearing logic inside main thread
  };

  const handleCloseAndReset = () => {
    if (step === 3) {
      onClearCart();
    }
    setStep(1);
    onClose();
  };

  return (
    <div className="checkout-overlay">
      <div className="checkout-modal vault-panel">
        
        {/* Header */}
        <div className="checkout-header">
          <div className="header-title-box">
            <Lock size={16} className="icon-gold" />
            <h3>SECURE ASSET SYSTEM</h3>
          </div>
          <button className="checkout-close" onClick={handleCloseAndReset}>
            <X size={18} />
          </button>
        </div>

        {/* Wizard Progress Bar */}
        <div className="progress-bar-container">
          <div className={`progress-step ${step >= 1 ? "step-active" : ""}`}>
            <span>01 CLIENT INFO</span>
          </div>
          <ChevronRight size={12} className="progress-arrow" />
          <div className={`progress-step ${step >= 2 ? "step-active" : ""}`}>
            <span>02 SETTLEMENT</span>
          </div>
          <ChevronRight size={12} className="progress-arrow" />
          <div className={`progress-step ${step >= 3 ? "step-active" : ""}`}>
            <span>03 DISPATCH</span>
          </div>
        </div>

        {/* Step 1: Collector Info */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="checkout-form">
            <h4 className="form-legend">COLLECTOR DELIVERY SPECIFICATIONS</h4>
            
            <div className="form-row">
              <div className="form-group flex-1">
                <label>FULL LEGAL NAME</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="Arthur Pendelton"
                  value={formData.fullName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group flex-1">
                <label>ENCRYPTED EMAIL</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="collector@domain.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <label>SECURE PHONE / SIGNAL ID</label>
                <input
                  type="text"
                  name="phone"
                  required
                  placeholder="+44 7911 123456"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group flex-1">
                <label>VAULT/SHIPPING BOUNDARY</label>
                <input
                  type="text"
                  name="vaultAddress"
                  required
                  placeholder="Mayfair Private Vaults, Suite 12B"
                  value={formData.vaultAddress}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="order-summary-card">
              <span className="summary-title">LEDGER ALLOCATION SUMMARY</span>
              <div className="summary-row">
                <span>Allocated Pieces ({cartItems.length}):</span>
                <span className="total-gold font-serif">{calculateTotal()}</span>
              </div>
            </div>

            <button type="submit" className="btn-luxury btn-luxury-solid btn-full-width">
              Proceed to Settlement Terms <ChevronRight size={12} style={{ marginLeft: 4 }} />
            </button>
          </form>
        )}

        {/* Step 2: Settlement Terms */}
        {step === 2 && (
          <div className="checkout-form">
            <h4 className="form-legend">SELECT TRANSACTION CHANNEL</h4>
            
            <div className="settlement-options">
              <label className={`settlement-card ${formData.paymentMethod === "wire" ? "selected-card" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="wire"
                  checked={formData.paymentMethod === "wire"}
                  onChange={handleInputChange}
                />
                <div className="settlement-info">
                  <strong>BANK WIRE TRANSFer (Recommended)</strong>
                  <p>Secured zero-fee allocation through Barclays London.</p>
                </div>
              </label>

              <label className={`settlement-card ${formData.paymentMethod === "escrow" ? "selected-card" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="escrow"
                  checked={formData.paymentMethod === "escrow"}
                  onChange={handleInputChange}
                />
                <div className="settlement-info">
                  <strong>ESCROW.COM HOLDING SERVICE</strong>
                  <p>Transaction held in escrow vault until physical appraisal.</p>
                </div>
              </label>

              <label className={`settlement-card ${formData.paymentMethod === "crypto" ? "selected-card" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="crypto"
                  checked={formData.paymentMethod === "crypto"}
                  onChange={handleInputChange}
                />
                <div className="settlement-info">
                  <strong>SECURE CRYPTO VAULT (USDT / BTC)</strong>
                  <p>Instant ledger allocation via decentralised network.</p>
                </div>
              </label>
            </div>

            <div className="order-summary-card">
              <span className="summary-title">TOTAL VALUATION</span>
              <div className="summary-row">
                <span>Barclays Escrow Target:</span>
                <span className="total-gold font-serif">{calculateTotal()}</span>
              </div>
            </div>

            <div className="form-actions-row">
              <button className="btn-luxury" onClick={() => setStep(1)}>
                Back
              </button>
              <button className="btn-luxury btn-luxury-solid flex-1" onClick={handleCompleteCheckout}>
                Authorize Allocation Ledger
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Allocation Complete */}
        {step === 3 && (
          <div className="checkout-success-container">
            <ShieldCheck size={48} className="icon-gold animate-scale-up" />
            
            <h3>ALLOCATION PRE-SECURED</h3>
            <p className="success-intro">
              Congratulations, <strong>{formData.fullName}</strong>. Your requested timepieces have been temporarily locked in our ledger database.
            </p>

            <div className="invoice-coordinates vault-panel">
              <div className="coordinate-header">
                <strong>ROUTING COORDINATES</strong>
                <span className="tx-hash">HASH: {Math.random().toString(36).substring(2, 12).toUpperCase()}</span>
              </div>
              <div className="coordinate-body">
                {formData.paymentMethod === "wire" && (
                  <>
                    <p>Bank: <strong>Barclays Bank Plc, London</strong></p>
                    <p>Beneficiary: <strong>Mafioso Sourcing House Ltd</strong></p>
                    <p>IBAN: <strong>GB49 BARC 2079 4601 4829 30</strong></p>
                    <p>Swift/BIC: <strong>BARCGB22XXX</strong></p>
                  </>
                )}
                {formData.paymentMethod === "escrow" && (
                  <>
                    <p>Escrow Provider: <strong>Escrow.com (Partner Vault)</strong></p>
                    <p>Escrow Ledger ID: <strong>ESC-902-MAF-{Math.floor(1000 + Math.random() * 9000)}</strong></p>
                    <p>Status: <strong>Awaiting Seller Wire Bindings</strong></p>
                  </>
                )}
                {formData.paymentMethod === "crypto" && (
                  <>
                    <p>Crypto Asset: <strong>USDT (ERC-20 Protocol)</strong></p>
                    <p>Vault Address: <strong>0x7946014829302c5a059c9999f5e5c94cd9640148</strong></p>
                  </>
                )}
                <div className="invoice-total">
                  <span>Valuation Target:</span>
                  <strong className="gold-text font-serif">{calculateTotal()}</strong>
                </div>
              </div>
            </div>

            <p className="success-note">
              Please execute the settlement within 24 hours. Once the wire or escrow is matched by our accounting ledger, the armored courier dispatch is scheduled.
            </p>

            <div className="success-buttons">
              <button className="btn-luxury" onClick={() => window.print()}>
                <Printer size={12} style={{ marginRight: 8 }} /> Print Coordinates
              </button>
              <button className="btn-luxury btn-luxury-solid flex-1" onClick={handleCloseAndReset}>
                Return to Vault
              </button>
            </div>
          </div>
        )}

      </div>

      <style jsx>{`
        .checkout-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(5, 5, 5, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: modalFadeIn 0.3s ease-out forwards;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .checkout-modal {
          width: 100%;
          max-width: 650px;
          padding: 40px;
          background-color: rgba(18, 18, 18, 0.95);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8), 0 0 20px var(--accent-gold-glow);
          border-radius: 4px;
        }

        .checkout-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(197, 160, 89, 0.08);
          padding-bottom: 15px;
          margin-bottom: 25px;
        }

        .header-title-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .header-title-box h3 {
          font-size: 0.85rem;
          letter-spacing: 0.15em;
        }

        .checkout-close {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: none;
          transition: var(--transition-fast);
        }

        .checkout-close:hover {
          color: var(--accent-gold);
        }

        /* Wizard Progress */
        .progress-bar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 35px;
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.03);
          padding: 10px 20px;
        }

        .progress-step {
          font-size: 0.62rem;
          letter-spacing: 0.15em;
          color: var(--text-dark);
          font-weight: 600;
        }

        .step-active {
          color: var(--accent-gold);
        }

        .progress-arrow {
          color: var(--text-dark);
        }

        /* Forms */
        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-legend {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          color: var(--text-platinum);
          margin-bottom: 5px;
        }

        .form-row {
          display: flex;
          gap: 20px;
        }

        @media (max-width: 576px) {
          .form-row {
            flex-direction: column;
            gap: 20px;
          }
        }

        .flex-1 {
          flex: 1;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-group label {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .form-group input {
          background: rgba(5, 5, 5, 0.6);
          border: 1px solid var(--color-gunmetal);
          color: var(--text-platinum);
          padding: 12px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          transition: var(--transition-fast);
        }

        .form-group input:focus {
          border-color: var(--accent-gold);
          box-shadow: 0 0 10px rgba(197, 160, 89, 0.1);
          outline: none;
        }

        .order-summary-card {
          background: rgba(197, 160, 89, 0.02);
          border: 1px dashed rgba(197, 160, 89, 0.15);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .summary-title {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          letter-spacing: 0.05em;
        }

        .total-gold {
          color: var(--accent-gold);
          font-weight: 700;
          font-size: 1.15rem;
        }

        /* Settlement methods card */
        .settlement-options {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .settlement-card {
          display: flex;
          align-items: center;
          gap: 20px;
          border: 1px solid var(--color-gunmetal);
          padding: 18px 25px;
          cursor: none;
          background-color: rgba(5, 5, 5, 0.4);
          transition: var(--transition-medium);
        }

        .settlement-card input {
          accent-color: var(--accent-gold);
          cursor: none;
        }

        .selected-card {
          border-color: var(--accent-gold);
          background-color: rgba(197, 160, 89, 0.03);
          box-shadow: 0 0 15px var(--accent-gold-glow);
        }

        .settlement-info strong {
          display: block;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          color: var(--text-platinum);
          margin-bottom: 4px;
        }

        .settlement-info p {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .form-actions-row {
          display: flex;
          gap: 15px;
        }

        /* Step 3 Success coordinates */
        .checkout-success-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
        }

        .checkout-success-container h3 {
          font-size: 1.3rem;
          letter-spacing: 0.15em;
        }

        .success-intro {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 450px;
        }

        .invoice-coordinates {
          width: 100%;
          border: 1px solid rgba(197, 160, 89, 0.15);
          background-color: rgba(5,5,5,0.4);
          border-radius: 4px;
          overflow: hidden;
        }

        .coordinate-header {
          background-color: rgba(197, 160, 89, 0.04);
          padding: 12px 20px;
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          border-bottom: 1px solid rgba(197, 160, 89, 0.1);
        }

        .tx-hash {
          color: var(--accent-gold);
          font-weight: 600;
        }

        .coordinate-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          text-align: left;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .coordinate-body p strong {
          color: var(--text-platinum);
        }

        .invoice-total {
          border-top: 1px dashed rgba(197, 160, 89, 0.15);
          margin-top: 10px;
          padding-top: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .invoice-total strong {
          font-size: 1.3rem;
        }

        .success-note {
          font-size: 0.72rem;
          color: var(--text-dark);
          line-height: 1.6;
          max-width: 480px;
        }

        .success-buttons {
          width: 100%;
          display: flex;
          gap: 15px;
        }
      `}</style>
    </div>
  );
}
