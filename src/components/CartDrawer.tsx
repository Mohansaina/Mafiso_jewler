"use client";

import { Product } from "@/lib/mockData";
import { X, Trash2, ShieldCheck, ArrowRight, ShoppingBag } from "lucide-react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Product[];
  onRemoveItem: (id: string) => void;
  onTriggerCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onTriggerCheckout
}: CartDrawerProps) {
  
  // Helper to parse price string like "£145,000" to number
  const calculateTotal = () => {
    const total = cartItems.reduce((acc, item) => {
      const num = parseInt(item.price.replace(/[£,]/g, ""), 10);
      return acc + (isNaN(num) ? 0 : num);
    }, 0);
    return `£${total.toLocaleString()}`;
  };

  return (
    <div className={`cart-drawer-backdrop ${isOpen ? "backdrop-open" : ""}`} onClick={onClose}>
      <div className={`cart-drawer vault-panel ${isOpen ? "drawer-open" : ""}`} onClick={(e) => e.stopPropagation()}>
        
        {/* Drawer Header */}
        <div className="drawer-header">
          <div className="drawer-title-box">
            <ShoppingBag size={18} className="icon-gold" />
            <h3>PRIVATE LEDGER</h3>
          </div>
          <button className="drawer-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Cart Item Count */}
        <div className="cart-counter">
          <span>ALLOCATED ASSETS: <strong>{cartItems.length}</strong></span>
        </div>

        {/* Drawer Content */}
        {cartItems.length === 0 ? (
          <div className="empty-cart-state">
            <ShoppingBag size={32} className="icon-dark" />
            <p>Your private ledger is empty.</p>
            <span>Browse our catalog to allocate timepieces and jewelry.</span>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.model} className="cart-item-img" />
                  <div className="cart-item-details">
                    <span className="cart-item-brand">{item.brand}</span>
                    <span className="cart-item-model">{item.model}</span>
                    <span className="cart-item-price">{item.price}</span>
                  </div>
                  <button
                    className="cart-item-remove-btn"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove asset"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Footer / Checkout Allocation */}
            <div className="cart-footer">
              <div className="cart-total-row">
                <span className="total-label">AGGREGATE VALUATION:</span>
                <span className="total-amount gold-text">{calculateTotal()}</span>
              </div>
              
              <div className="security-escrow-badge">
                <ShieldCheck size={14} className="icon-gold" />
                <span>SECURED TRANSACTION LEDGER</span>
              </div>

              <button
                className="btn-luxury btn-luxury-solid btn-full-width checkout-trigger-btn"
                onClick={onTriggerCheckout}
              >
                Secure Allocation <ArrowRight size={12} style={{ marginLeft: 8 }} />
              </button>
            </div>
          </>
        )}

      </div>

      <style jsx>{`
        .cart-drawer-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(5, 5, 5, 0.6);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          z-index: 2200;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.5s ease;
        }

        .backdrop-open {
          opacity: 1;
          pointer-events: auto;
        }

        .cart-drawer {
          position: absolute;
          top: 0;
          right: 0;
          width: 100%;
          max-width: 460px;
          height: 100%;
          background: rgba(18, 18, 18, 0.96);
          border-left: 1px solid rgba(197, 160, 89, 0.1);
          box-shadow: -20px 0 50px rgba(0,0,0,0.8);
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .drawer-open {
          transform: translateX(0);
        }

        .drawer-header {
          padding: 30px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .drawer-title-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .drawer-title-box h3 {
          font-size: 0.9rem;
          letter-spacing: 0.15em;
        }

        .drawer-close {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: none;
          transition: var(--transition-fast);
        }

        .drawer-close:hover {
          color: var(--accent-gold);
        }

        .cart-counter {
          background: rgba(197, 160, 89, 0.03);
          border-bottom: 1px solid rgba(197, 160, 89, 0.05);
          padding: 12px 30px;
          font-size: 0.65rem;
          letter-spacing: 0.15em;
        }

        .cart-counter strong {
          color: var(--accent-gold);
        }

        .empty-cart-state {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px;
          gap: 15px;
        }

        .icon-dark {
          color: var(--text-dark);
        }

        .empty-cart-state p {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .empty-cart-state span {
          font-size: 0.7rem;
          color: var(--text-dark);
          max-width: 240px;
          line-height: 1.6;
        }

        .cart-items-list {
          flex-grow: 1;
          overflow-y: auto;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 15px;
          border-bottom: 1px solid rgba(255,255,255,0.02);
          padding-bottom: 20px;
        }

        .cart-item-img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          background-color: #0b0b0b;
        }

        .cart-item-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex-grow: 1;
        }

        .cart-item-brand {
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--accent-gold);
          text-transform: uppercase;
        }

        .cart-item-model {
          font-family: var(--font-display);
          font-size: 0.85rem;
          letter-spacing: 0.02em;
          color: var(--text-platinum);
        }

        .cart-item-price {
          font-family: var(--font-serif);
          font-size: 0.95rem;
          color: var(--text-platinum);
          font-weight: 600;
        }

        .cart-item-remove-btn {
          background: transparent;
          border: none;
          color: var(--text-dark);
          cursor: none;
          transition: var(--transition-fast);
        }

        .cart-item-remove-btn:hover {
          color: #ff3b30;
        }

        /* Cart Footer */
        .cart-footer {
          padding: 30px;
          border-top: 1px solid rgba(255,255,255,0.03);
          background: rgba(10,10,10,0.5);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cart-total-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
        }

        .total-label {
          color: var(--text-muted);
        }

        .total-amount {
          font-family: var(--font-serif);
          font-size: 1.3rem;
          font-weight: 700;
        }

        .security-escrow-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.6rem;
          color: var(--text-dark);
          letter-spacing: 0.05em;
        }

        .checkout-trigger-btn {
          padding: 15px;
          text-align: center;
        }
      `}</style>
    </div>
  );
}
