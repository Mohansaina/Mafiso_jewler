"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// Static component imports
import Header from "@/components/Header";
import OpeningSequence from "@/components/OpeningSequence";
import Collection from "@/components/Collection";
import ExplodedWatch from "@/components/ExplodedWatch";
import Sourcing from "@/components/Sourcing";
import SellWatch from "@/components/SellWatch";
import Testimonials from "@/components/Testimonials";

// E-commerce & Motion imports
import AmbientParticles from "@/components/AmbientParticles";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import { Product } from "@/lib/mockData";
import { Shield, MapPin, Mail, Phone, Lock } from "lucide-react";

// Dynamic import for Hero3D to bypass Next SSR canvas compile warnings
const Hero3D = dynamic(() => import("@/components/Hero3D"), {
  ssr: false,
  loading: () => (
    <div className="canvas-placeholder">
      <div className="spinner"></div>
    </div>
  )
});

export default function Home() {
  // Sourcing pre-fill binding
  const [prefilledSourcing, setPrefilledSourcing] = useState({ model: "", brand: "" });

  // E-commerce state hooks
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Drawer open toggle states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setIsCheckoutOpen(false);
  };

  // Wishlist operations
  const handleAddToWishlist = (product: Product) => {
    setWishlistItems((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        // Toggle off if already exists
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (id: string) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleMoveToCart = (product: Product) => {
    handleAddToCart(product);
  };

  // Catalog detail sheet trigger
  const handleOpenDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleSelectProductForSourcing = (modelName: string, brandName: string) => {
    setPrefilledSourcing({ model: modelName, brand: brandName });
  };

  const handleClearPrefill = () => {
    setPrefilledSourcing({ model: "", brand: "" });
  };

  return (
    <>
      {/* Golden Grid Ambient Background Canvas */}
      <AmbientParticles />

      {/* Cinematic Screen Loader */}
      <OpeningSequence />

      {/* Global Navigation Header with Cart and Wishlist toggles */}
      <Header
        cartCount={cartItems.length}
        wishlistCount={wishlistItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <main>
        {/* Phase 1: 3D Watch Hero Section */}
        <Hero3D />

        {/* Phase 2: Acquisitions Inventory (Catalog) with interactive props */}
        <Collection
          onSelectProductForSourcing={handleSelectProductForSourcing}
          onOpenDetails={handleOpenDetails}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          cartItemIds={cartItems.map((item) => item.id)}
          wishlistItemIds={wishlistItems.map((item) => item.id)}
        />

        {/* Phase 3: Provenance & Exploded Inspection (Authentication) */}
        <ExplodedWatch />

        {/* Phase 4: Sourcing Network */}
        <Sourcing
          prefilledModel={prefilledSourcing.model}
          prefilledBrand={prefilledSourcing.brand}
          onClearPrefill={handleClearPrefill}
        />

        {/* Phase 5: Sell your watch Portal */}
        <SellWatch />

        {/* Phase 6: Collector Magazine Testimonials */}
        <Testimonials />

        {/* Phase 7: Final Cinematic Spotlight CTA */}
        <section className="final-cta-section">
          <div className="cta-backdrop"></div>
          <div className="cta-content">
            <span className="cta-label">ACCESS PRIVILEGE</span>
            <h2 className="cta-title">YOUR NEXT TIMEPIECE AWAITS</h2>
            <div className="cta-divider"></div>
            <p className="cta-desc">
              Connect with our partners today to activate your sourcing channel or list your piece on our private ledger.
            </p>
            <button
              className="btn-luxury btn-luxury-solid"
              onClick={() => {
                const element = document.getElementById("sourcing-network");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Request Private Sourcing
            </button>
          </div>
        </section>
      </main>

      {/* Slide-out Cart Drawer panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onTriggerCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Slide-out Wishlist Drawer panel */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveItem={handleRemoveFromWishlist}
        onMoveToCart={handleMoveToCart}
      />

      {/* Technical Detail Sheet Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
          onSourcing={handleSelectProductForSourcing}
        />
      )}

      {/* Multi-step Wiring Allocation Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={handleClearCart}
      />

      {/* Luxury Footer */}
      <footer className="luxury-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-monogram">M</div>
            <div>
              <h3>MAFIOSO JEWELZ</h3>
              <p>Luxury Watch & Jewelry Acquisition House</p>
            </div>
          </div>
          <div className="footer-network">
            <span className="network-title">NETWORK NODES</span>
            <div className="network-nodes">
              <span className="node-item"><MapPin size={10} className="icon-gold" /> LONDON</span>
              <span className="node-item"><MapPin size={10} className="icon-gold" /> GENEVA</span>
              <span className="node-item"><MapPin size={10} className="icon-gold" /> DUBAI</span>
              <span className="node-item"><MapPin size={10} className="icon-gold" /> HONG KONG</span>
              <span className="node-item"><MapPin size={10} className="icon-gold" /> NEW YORK</span>
            </div>
          </div>
        </div>

        <div className="footer-mid">
          <div className="footer-col">
            <h4>ACQUISITIONS</h4>
            <a href="#featured-collection" className="footer-link">Ledger Directory</a>
            <a href="#sourcing-network" className="footer-link">Sourcing Portal</a>
            <a href="#sell-valuation" className="footer-link">Private Valuation</a>
          </div>
          <div className="footer-col">
            <h4>PROVENANCE</h4>
            <a href="#auth-process" className="footer-link">5-Stage Inspection</a>
            <a href="#auth-process" className="footer-link">Spectrometry Analysis</a>
            <a href="#auth-process" className="footer-link">Water Certification</a>
          </div>
          <div className="footer-col">
            <h4>DIRECT CHANNELS</h4>
            <span className="footer-contact"><Mail size={12} className="icon-gold" /> secure@mafiosojewelz.com</span>
            <span className="footer-contact"><Phone size={12} className="icon-gold" /> +44 (0) 20 7946 0148</span>
            <span className="footer-contact"><Lock size={12} className="icon-gold" /> Signal / WhatsApp Direct</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} MAFIOSO JEWELZ ACQUISITION HOUSE LTD. Registered in England & Wales.
          </p>
          <div className="legal-links">
            <a href="#" className="legal-link">Privacy Ledger</a>
            <a href="#" className="legal-link">Terms of Access</a>
            <a href="#" className="legal-link">AML Compliance</a>
          </div>
        </div>
      </footer>

      {/* Global CSS injections for general app styling */}
      <style jsx global>{`
        main {
          background-color: var(--bg-matte-black);
          position: relative;
        }

        .ambient-particles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 0;
        }

        .final-cta-section {
          position: relative;
          padding: 140px 20px;
          background-color: #040404;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          z-index: 5;
        }

        .cta-backdrop {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 50% 50%, rgba(197, 160, 89, 0.04) 0%, transparent 60%);
          z-index: 1;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          max-width: 600px;
        }

        .cta-label {
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .cta-title {
          font-size: 2.2rem;
          letter-spacing: 0.15em;
        }

        .cta-divider {
          width: 60px;
          height: 1px;
          background-color: var(--accent-gold-dim);
        }

        .cta-desc {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.8;
          margin-bottom: 15px;
        }

        /* Footer styling */
        .luxury-footer {
          background-color: #030303;
          border-top: 1px solid rgba(197, 160, 89, 0.08);
          padding: 80px 8% 40px 8%;
          color: var(--text-muted);
          font-size: 0.8rem;
          position: relative;
          z-index: 5;
        }

        @media (max-width: 768px) {
          .luxury-footer {
            padding: 60px 20px 30px 20px;
          }
        }

        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.03);
          padding-bottom: 40px;
          margin-bottom: 40px;
        }

        @media (max-width: 768px) {
          .footer-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 30px;
          }
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .brand-monogram {
          width: 40px;
          height: 40px;
          border: 1px solid var(--accent-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-size: 1.2rem;
          color: var(--accent-gold);
          font-weight: bold;
        }

        .footer-brand h3 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          letter-spacing: 0.1em;
          color: var(--text-platinum);
          line-height: 1;
        }

        .footer-brand p {
          font-size: 0.6rem;
          letter-spacing: 0.15em;
          color: var(--accent-gold);
          text-transform: uppercase;
          margin-top: 3px;
        }

        .footer-network {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .network-title {
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .network-nodes {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .node-item {
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: var(--text-platinum);
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .footer-mid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
          border-bottom: 1px solid rgba(255,255,255,0.03);
          padding-bottom: 40px;
          margin-bottom: 40px;
        }

        @media (max-width: 768px) {
          .footer-mid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .footer-col h4 {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          color: var(--text-platinum);
          margin-bottom: 5px;
        }

        .footer-link {
          color: var(--text-muted);
          text-decoration: none;
          cursor: none;
          transition: var(--transition-fast);
          align-self: flex-start;
        }

        .footer-link:hover {
          color: var(--accent-gold);
          transform: translateX(5px);
        }

        .footer-contact {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.7rem;
          color: var(--text-dark);
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column-reverse;
            align-items: flex-start;
            gap: 20px;
          }
        }

        .legal-links {
          display: flex;
          gap: 20px;
        }

        .legal-link {
          color: var(--text-dark);
          text-decoration: none;
          cursor: none;
          transition: var(--transition-fast);
        }

        .legal-link:hover {
          color: var(--accent-gold);
        }
      `}</style>
    </>
  );
}
