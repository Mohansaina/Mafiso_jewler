"use client";

import { Product } from "@/lib/mockData";
import { X, Trash2, Heart, ShoppingBag, ArrowRight } from "lucide-react";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveItem: (id: string) => void;
  onMoveToCart: (product: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveItem,
  onMoveToCart
}: WishlistDrawerProps) {
  return (
    <div className={`wishlist-backdrop ${isOpen ? "backdrop-open" : ""}`} onClick={onClose}>
      <div className={`wishlist-drawer vault-panel ${isOpen ? "drawer-open" : ""}`} onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="drawer-header">
          <div className="drawer-title-box">
            <Heart size={18} className="icon-gold" />
            <h3>PRIVATE WISHLIST</h3>
          </div>
          <button className="drawer-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Counter */}
        <div className="wishlist-counter">
          <span>WISHLISTED TIMEPIECES: <strong>{wishlistItems.length}</strong></span>
        </div>

        {/* Content */}
        {wishlistItems.length === 0 ? (
          <div className="empty-state">
            <Heart size={32} className="icon-dark" />
            <p>Your wishlist is empty.</p>
            <span>Save pieces you want to watch or acquire later.</span>
          </div>
        ) : (
          <div className="wishlist-list">
            {wishlistItems.map((item) => (
              <div key={item.id} className="wishlist-item">
                <img src={item.image} alt={item.model} className="item-img" />
                <div className="item-details">
                  <span className="item-brand">{item.brand}</span>
                  <span className="item-model">{item.model}</span>
                  <span className="item-price">{item.price}</span>
                </div>
                
                <div className="item-actions">
                  <button
                    className="action-cart-btn"
                    onClick={() => {
                      onMoveToCart(item);
                      onRemoveItem(item.id);
                    }}
                    disabled={item.availability === "Acquired" || item.availability === "Reserved"}
                    aria-label="Move to cart ledger"
                  >
                    <ShoppingBag size={14} />
                  </button>
                  <button
                    className="action-remove-btn"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove wishlist"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      <style jsx>{`
        .wishlist-backdrop {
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

        .wishlist-drawer {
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

        .wishlist-counter {
          background: rgba(197, 160, 89, 0.03);
          border-bottom: 1px solid rgba(197, 160, 89, 0.05);
          padding: 12px 30px;
          font-size: 0.65rem;
          letter-spacing: 0.15em;
        }

        .wishlist-counter strong {
          color: var(--accent-gold);
        }

        .empty-state {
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

        .empty-state p {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .empty-state span {
          font-size: 0.7rem;
          color: var(--text-dark);
          max-width: 240px;
          line-height: 1.6;
        }

        .wishlist-list {
          flex-grow: 1;
          overflow-y: auto;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .wishlist-item {
          display: flex;
          align-items: center;
          gap: 15px;
          border-bottom: 1px solid rgba(255,255,255,0.02);
          padding-bottom: 20px;
        }

        .item-img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          background-color: #0b0b0b;
        }

        .item-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex-grow: 1;
        }

        .item-brand {
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--accent-gold);
          text-transform: uppercase;
        }

        .item-model {
          font-family: var(--font-display);
          font-size: 0.85rem;
          letter-spacing: 0.02em;
          color: var(--text-platinum);
        }

        .item-price {
          font-family: var(--font-serif);
          font-size: 0.95rem;
          color: var(--text-platinum);
          font-weight: 600;
        }

        .item-actions {
          display: flex;
          gap: 8px;
        }

        .action-cart-btn,
        .action-remove-btn {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.05);
          color: var(--text-muted);
          padding: 8px;
          cursor: none;
          transition: var(--transition-fast);
        }

        .action-cart-btn:hover {
          color: var(--accent-gold);
          border-color: var(--accent-gold-dim);
          background: rgba(197, 160, 89, 0.05);
        }

        .action-remove-btn:hover {
          color: #ff3b30;
          border-color: rgba(255, 59, 48, 0.15);
        }
      `}</style>
    </div>
  );
}
