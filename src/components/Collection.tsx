"use client";

import { useState } from "react";
import { mockProducts, Product } from "@/lib/mockData";
import { useTilt } from "@/hooks/useTilt";
import { Heart, ShoppingBag, Eye, ArrowRight } from "lucide-react";

interface CollectionProps {
  onSelectProductForSourcing: (modelName: string, brandName: string) => void;
  onOpenDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  cartItemIds: string[];
  wishlistItemIds: string[];
}

// Subcomponent to handle isolated 3D tilt tracking for each card
function ProductCard({
  product,
  onSelectProduct,
  onAddToCart,
  onAddToWishlist,
  onSourcing,
  isAddedToCart,
  isWishlisted
}: {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  onSourcing: (model: string, brand: string) => void;
  isAddedToCart: boolean;
  isWishlisted: boolean;
}) {
  const { elementRef, style, handleMouseMove, handleMouseLeave } = useTilt(8);

  return (
    <div
      ref={elementRef}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="catalog-card vault-panel"
    >
      <div className="card-image-wrapper" onClick={() => onSelectProduct(product)}>
        <img
          src={product.image}
          alt={`${product.brand} ${product.model}`}
          className="card-image"
          loading="lazy"
        />
        <div className="card-availability-badge">
          <span className={`status-indicator ${product.availability.toLowerCase().replace(" ", "-")}`}></span>
          {product.availability}
        </div>
        
        {/* Quick View Overlay on Image hover */}
        <div className="card-image-hover-overlay">
          <Eye size={20} className="hover-view-icon" />
          <span>INSPECT DETAILS</span>
        </div>
      </div>
      
      <div className="card-details">
        <div className="card-header-row">
          <span className="card-brand">{product.brand}</span>
          <div className="card-actions-quick">
            <button
              className={`action-btn-circle ${isWishlisted ? "wishlisted-active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                onAddToWishlist(product);
              }}
              title="Add to Wishlist"
            >
              <Heart size={12} fill={isWishlisted ? "var(--accent-gold)" : "none"} />
            </button>
            <button
              className={`action-btn-circle ${isAddedToCart ? "ledger-active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                if (!isAddedToCart) onAddToCart(product);
              }}
              disabled={product.availability === "Acquired" || product.availability === "Reserved"}
              title="Add to Ledger"
            >
              <ShoppingBag size={12} />
            </button>
          </div>
        </div>
        
        <h3 className="card-model" onClick={() => onSelectProduct(product)}>
          {product.model}
        </h3>
        
        <div className="card-specs">
          {Object.entries(product.specs).slice(0, 2).map(([key, val]) => (
            <div key={key} className="spec-row">
              <span className="spec-key">{key}:</span>
              <span className="spec-val">{val}</span>
            </div>
          ))}
        </div>

        <div className="card-footer-price">
          <div className="price-box">
            <span className="price-label">ESTIMATED VALUATION</span>
            <span className="price-amount">{product.price}</span>
          </div>
          <button
            className="card-action-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSourcing(product.model, product.brand);
            }}
          >
            Acquire <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Collection({
  onSelectProductForSourcing,
  onOpenDetails,
  onAddToCart,
  onAddToWishlist,
  cartItemIds,
  wishlistItemIds
}: CollectionProps) {
  const [filter, setFilter] = useState<"all" | "watch" | "jewelry">("all");

  const filteredProducts = mockProducts.filter((product) => {
    if (filter === "all") return true;
    return product.type === filter;
  });

  return (
    <section id="featured-collection" className="collection-section">
      <div className="section-header">
        <span className="section-label">Acquisitions Ledger</span>
        <h2 className="section-title">Exclusive Inventory</h2>
        <div className="section-divider"></div>
        <p className="section-desc">
          Bespoke high-complication timepieces and VVS diamond jewelz. Our private collection is updated dynamically.
        </p>

        {/* Filter Controls */}
        <div className="filter-controls">
          <button
            className={`filter-btn ${filter === "all" ? "filter-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Ledger
          </button>
          <button
            className={`filter-btn ${filter === "watch" ? "filter-active" : ""}`}
            onClick={() => setFilter("watch")}
          >
            Timepieces
          </button>
          <button
            className={`filter-btn ${filter === "jewelry" ? "filter-active" : ""}`}
            onClick={() => setFilter("jewelry")}
          >
            Fine Jewelz
          </button>
        </div>
      </div>

      {/* Grid of cinematic cards */}
      <div className="catalog-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelectProduct={onOpenDetails}
            onAddToCart={onAddToCart}
            onAddToWishlist={onAddToWishlist}
            onSourcing={onSelectProductForSourcing}
            isAddedToCart={cartItemIds.includes(product.id)}
            isWishlisted={wishlistItemIds.includes(product.id)}
          />
        ))}
      </div>

      {/* Styles local to catalog */}
      <style jsx global>{`
        .collection-section {
          padding: 120px 8% 80px 8%;
          background-color: var(--bg-matte-black);
          position: relative;
          z-index: 5;
        }

        @media (max-width: 768px) {
          .collection-section {
            padding: 80px 20px 40px 20px;
          }
        }

        .section-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 20px;
          margin-bottom: 60px;
        }

        .section-label {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .section-title {
          font-size: 2.5rem;
          letter-spacing: 0.15em;
        }

        .section-divider {
          width: 80px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .section-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          max-width: 550px;
          line-height: 1.8;
        }

        .filter-controls {
          display: flex;
          gap: 15px;
          margin-top: 20px;
          border-bottom: 1px solid rgba(197, 160, 89, 0.08);
          padding-bottom: 15px;
        }

        .filter-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          cursor: none;
          padding: 8px 16px;
          position: relative;
          transition: var(--transition-fast);
        }

        .filter-btn:hover {
          color: var(--text-platinum);
        }

        .filter-active {
          color: var(--accent-gold);
        }

        .filter-active::after {
          content: '';
          position: absolute;
          bottom: -16px;
          left: 0;
          width: 100%;
          height: 1px;
          background-color: var(--accent-gold);
        }

        /* Grid */
        .catalog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 40px;
          max-width: 1600px;
          margin: 0 auto;
        }

        @media (max-width: 480px) {
          .catalog-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Card container */
        .catalog-card {
          display: flex;
          flex-direction: column;
          border-radius: 4px;
          overflow: hidden;
          background-color: var(--bg-card-charcoal);
          border: 1px solid rgba(197, 160, 89, 0.05);
          transform-style: preserve-3d;
          transform: perspective(1000px);
        }

        .card-image-wrapper {
          position: relative;
          width: 100%;
          height: 380px;
          background-color: #0b0b0b;
          overflow: hidden;
          cursor: none;
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .card-image-wrapper:hover .card-image {
          transform: scale(1.04);
        }

        /* Hover Overlay View details */
        .card-image-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(5,5,5,0.4);
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .card-image-wrapper:hover .card-image-hover-overlay {
          opacity: 1;
        }

        .hover-view-icon {
          color: var(--accent-gold);
          transform: translateY(10px);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .card-image-wrapper:hover .hover-view-icon {
          transform: translateY(0);
        }

        .card-image-hover-overlay span {
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          color: var(--text-platinum);
          font-weight: 500;
        }

        .card-availability-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          background: rgba(5, 5, 5, 0.85);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-platinum);
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 6px 12px;
          display: flex;
          align-items: center;
          gap: 6px;
          z-index: 5;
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

        .card-details {
          padding: 25px;
          display: flex;
          flex-direction: column;
          gap: 15px;
          flex-grow: 1;
          background: linear-gradient(to bottom, rgba(18,18,18,0.5) 0%, rgba(10,10,10,0.9) 100%);
        }

        .card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-brand {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          color: var(--accent-gold);
          text-transform: uppercase;
        }

        .card-actions-quick {
          display: flex;
          gap: 8px;
        }

        .action-btn-circle {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.05);
          background: rgba(5,5,5,0.4);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: none;
          transition: var(--transition-fast);
        }

        .action-btn-circle:hover {
          color: var(--accent-gold);
          border-color: var(--accent-gold-dim);
          background: rgba(197, 160, 89, 0.05);
        }

        .wishlisted-active {
          color: var(--accent-gold) !important;
          border-color: var(--accent-gold) !important;
        }

        .ledger-active {
          color: var(--accent-gold) !important;
          border-color: var(--accent-gold) !important;
          background: rgba(197, 160, 89, 0.08) !important;
        }

        .card-model {
          font-family: var(--font-display);
          font-size: 1.1rem;
          letter-spacing: 0.05em;
          font-weight: 500;
          line-height: 1.4;
          text-transform: none;
          cursor: none;
          transition: var(--transition-fast);
        }

        .card-model:hover {
          color: var(--accent-gold);
        }

        .card-specs {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 5px;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
          padding: 12px 0;
        }

        .spec-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
          letter-spacing: 0.02em;
        }

        .spec-key {
          color: var(--text-muted);
        }

        .spec-val {
          color: var(--text-platinum);
          font-weight: 400;
          text-align: right;
        }

        .card-footer-price {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
        }

        .price-box {
          display: flex;
          flex-direction: column;
        }

        .price-label {
          font-size: 0.55rem;
          letter-spacing: 0.15em;
          color: var(--text-muted);
        }

        .price-amount {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-platinum);
          margin-top: 2px;
        }

        .card-action-btn {
          background: transparent;
          border: 1px solid var(--accent-gold-dim);
          color: var(--text-platinum);
          font-family: var(--font-sans);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 10px 18px;
          cursor: none;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: var(--transition-fast);
        }

        .card-action-btn:hover {
          border-color: var(--accent-gold);
          background: rgba(197, 160, 89, 0.05);
          color: var(--accent-gold);
        }
      `}</style>
    </section>
  );
}
