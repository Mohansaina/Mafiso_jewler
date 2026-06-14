"use client";

import { Product } from "@/lib/mockData";
import { X, ShieldCheck, ShoppingBag, Heart, Search } from "lucide-react";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onSourcing: (model: string, brand: string) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onAddToWishlist,
  onSourcing
}: ProductDetailModalProps) {
  return (
    <div className="detail-modal-overlay">
      <div className="detail-modal vault-panel">
        
        {/* Close Button */}
        <button className="detail-close-btn" onClick={onClose} aria-label="Close Product Sheets">
          <X size={20} />
        </button>

        <div className="detail-grid">
          {/* Left: Image Showcase */}
          <div className="detail-visual">
            <div className="detail-badge-wrapper">
              <span className={`status-indicator ${product.availability.toLowerCase().replace(" ", "-")}`}></span>
              {product.availability}
            </div>
            <img
              src={product.image}
              alt={`${product.brand} ${product.model}`}
              className="detail-img"
            />
          </div>

          {/* Right: Technical Specs & Acquisition Forms */}
          <div className="detail-info">
            <span className="detail-brand">{product.brand}</span>
            <h2 className="detail-title">{product.model}</h2>
            <div className="detail-divider"></div>
            
            <div className="detail-price-box">
              <span className="price-label">ACQUISITION VALUATION</span>
              <span className="price-amount">{product.price}</span>
            </div>

            <p className="detail-intro">
              This exceptional piece is fully inspected and verified by our in-house horologists. Available for immediate vault transfer, private delivery, or trade-in credit adjustments.
            </p>

            <div className="specs-table-container">
              <span className="table-title">TECHNICAL SPECIFICATIONS</span>
              <table className="specs-table">
                <tbody>
                  {Object.entries(product.specs).map(([key, value]) => (
                    <tr key={key}>
                      <td className="spec-label-cell">{key}</td>
                      <td className="spec-value-cell">{value}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="spec-label-cell">Category</td>
                    <td className="spec-value-cell">{product.type === "watch" ? "Complicated Timepiece" : "Fine Jewelry Asset"}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* E-commerce & Action Buttons */}
            <div className="detail-actions">
              <button
                className="btn-luxury btn-luxury-solid flex-1"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                disabled={product.availability === "Acquired" || product.availability === "Reserved"}
              >
                <ShoppingBag size={14} style={{ marginRight: 8 }} />
                {product.availability === "Acquired" || product.availability === "Reserved" 
                  ? "Allocated" 
                  : "Add to Private Ledger"}
              </button>
              
              <button
                className="btn-luxury"
                onClick={() => {
                  onAddToWishlist(product);
                  onClose();
                }}
              >
                <Heart size={14} style={{ marginRight: 8 }} /> Wishlist
              </button>

              <button
                className="btn-luxury flex-1"
                onClick={() => {
                  onSourcing(product.model, product.brand);
                  onClose();
                }}
              >
                <Search size={14} style={{ marginRight: 8 }} /> Sourcing Query
              </button>
            </div>

            <div className="security-guarantee">
              <ShieldCheck size={16} className="icon-gold" />
              <span>Includes Certificate of Authenticity & 24-Month Sourcing Desk Warranty</span>
            </div>

          </div>
        </div>

      </div>

      <style jsx>{`
        .detail-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(5, 5, 5, 0.9);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 2500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
          animation: modalFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .detail-modal {
          width: 100%;
          max-width: 1100px;
          position: relative;
          background: rgba(18, 18, 18, 0.95);
          box-shadow: 0 30px 60px rgba(0,0,0,0.8), 0 0 30px var(--accent-gold-glow);
          border-radius: 4px;
          overflow: hidden;
        }

        @media (max-width: 992px) {
          .detail-modal {
            max-height: 90vh;
            overflow-y: auto;
          }
        }

        .detail-close-btn {
          position: absolute;
          top: 25px;
          right: 25px;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: none;
          z-index: 10;
          transition: var(--transition-fast);
        }

        .detail-close-btn:hover {
          color: var(--accent-gold);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
        }

        @media (max-width: 992px) {
          .detail-grid {
            grid-template-columns: 1fr;
          }
        }

        .detail-visual {
          position: relative;
          height: 600px;
          background-color: #0d0d0d;
        }

        @media (max-width: 992px) {
          .detail-visual {
            height: 350px;
          }
        }

        .detail-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .detail-badge-wrapper {
          position: absolute;
          top: 25px;
          left: 25px;
          background: rgba(5, 5, 5, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-platinum);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 6px 12px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .status-indicator {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }

        .status-indicator.available { background-color: #4cd964; box-shadow: 0 0 8px #4cd964; }
        .status-indicator.in-transit { background-color: #ffcc00; box-shadow: 0 0 8px #ffcc00; }
        .status-indicator.reserved { background-color: #ff3b30; box-shadow: 0 0 8px #ff3b30; }
        .status-indicator.acquired { background-color: var(--text-muted); }

        .detail-info {
          padding: 50px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .detail-info {
            padding: 30px 20px;
          }
        }

        .detail-brand {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          text-transform: uppercase;
        }

        .detail-title {
          font-family: var(--font-display);
          font-size: 1.8rem;
          letter-spacing: 0.05em;
          line-height: 1.3;
          text-transform: none;
        }

        .detail-divider {
          width: 60px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .detail-price-box {
          display: flex;
          flex-direction: column;
        }

        .price-label {
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          color: var(--text-muted);
        }

        .price-amount {
          font-family: var(--font-serif);
          font-size: 1.6rem;
          font-weight: 600;
          color: var(--text-platinum);
          margin-top: 4px;
        }

        .detail-intro {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.7;
        }

        .specs-table-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          padding-top: 15px;
        }

        .table-title {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .specs-table {
          width: 100%;
          border-collapse: collapse;
        }

        .specs-table tr {
          border-bottom: 1px solid rgba(255,255,255,0.02);
        }

        .spec-label-cell {
          padding: 8px 0;
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          width: 35%;
        }

        .spec-value-cell {
          padding: 8px 0;
          font-size: 0.75rem;
          color: var(--text-platinum);
          text-align: right;
        }

        .detail-actions {
          display: flex;
          gap: 12px;
          margin-top: 10px;
        }

        @media (max-width: 576px) {
          .detail-actions {
            flex-direction: column;
          }
        }

        .flex-1 {
          flex: 1;
        }

        .security-guarantee {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.65rem;
          color: var(--text-dark);
          margin-top: 5px;
        }
      `}</style>
    </div>
  );
}
